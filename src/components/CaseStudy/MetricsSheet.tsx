'use client';

import type {
  MetricsSheet as SheetData,
  TraversalMark,
} from '@/content/en/projects';
import { useLang } from '@/hooks/useLang';
import { t } from '@/lib/ui';

/*
 * The drawing is measured in tiles: platforms 2 tiles wide, with room above
 * the highest one for the jump arcs and some ground below the lowest. The
 * grid lines fall on the platforms' edges and tops.
 */
const PLATFORM = 2;
const MARGIN = 0.5;
const HEADROOM = 1.5;
const GROUND = 1.5;
/** How far apart the platforms of the heights drawing stand. */
const STEP_GAP = 2;

type Point = [number, number];

export interface Strip {
  width: number;
  height: number;
  /** The top-left corner of each platform, left to right. */
  platforms: Point[];
}

/** The height of each platform's top, from the first one's. */
const levelsOf = (rises: number[]) =>
  rises.reduce((all, rise, i) => [...all, all[i] + rise], [0]);

/**
 * Platforms side by side: `gaps[i]` tiles between platform i and the next,
 * whose top is `rises[i]` tiles higher (lower, if negative). The drawing
 * is tall enough for every level in `shared` too, so that two drawings can
 * share one ground line.
 */
export function layoutStrip(
  gaps: number[],
  rises: number[],
  shared: number[] = [],
): Strip {
  const levels = levelsOf(rises);
  const highest = Math.max(...levels, ...shared);
  const lowest = Math.min(...levels, ...shared);
  let x = MARGIN;
  const platforms = levels.map((level, i): Point => {
    const corner: Point = [x, HEADROOM + highest - level];
    x += PLATFORM + (gaps[i] ?? 0);
    return corner;
  });
  return {
    width: x + MARGIN,
    height: HEADROOM + highest - lowest + GROUND,
    platforms,
  };
}

const round = (n: number) => Number(n.toFixed(3));

/** A jump from `from` to `to`, curving through `control`, with an arrowhead at the end. */
function jumpPath(from: Point, control: Point, to: Point): string {
  const [dx, dy] = [to[0] - control[0], to[1] - control[1]];
  const length = Math.hypot(dx, dy) || 1;
  const head = (angle: number): Point => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const [ux, uy] = [-dx / length, -dy / length];
    return [
      round(to[0] + 0.35 * (ux * cos - uy * sin)),
      round(to[1] + 0.35 * (ux * sin + uy * cos)),
    ];
  };
  const [left, right] = [head(0.45), head(-0.45)];
  return [
    `M${round(from[0])} ${round(from[1])}`,
    `Q${round(control[0])} ${round(control[1])} ${round(to[0])} ${round(to[1])}`,
    `M${left[0]} ${left[1]}L${round(to[0])} ${round(to[1])}L${right[0]} ${right[1]}`,
  ].join('');
}

function cross([x, y]: Point, size = 0.28): string {
  return `M${x - size} ${y - size}L${x + size} ${y + size}M${x + size} ${y - size}L${x - size} ${y + size}`;
}

interface Drawn {
  key: string;
  className: string;
  d: string;
}

/** The marks over gap `i`: a jump that lands, one that falls short, or a cross. */
function marksFor(
  mark: TraversalMark,
  a: Point,
  b: Point,
  kind: 'gap' | 'height',
): Drawn[] {
  const gapStart = a[0] + PLATFORM;
  const gapEnd = b[0];
  const middle = (gapStart + gapEnd) / 2;
  const takeOff: Point = [gapStart - 0.5, a[1]];
  const landing: Point = [gapEnd + 0.5, b[1]];
  const key = mark.value;

  if (kind === 'gap') {
    if (mark.verdict === 'no') {
      return [
        {
          key: `${key}-span`,
          className: 'metrics-span-no',
          d: `M${gapStart} ${a[1]}H${gapEnd}`,
        },
        {
          key: `${key}-cross`,
          className: 'metrics-cross',
          d: cross([middle, a[1] - 0.7]),
        },
      ];
    }
    const jump: Drawn = {
      key: `${key}-jump`,
      className: 'metrics-jump',
      d: jumpPath(takeOff, [middle, a[1] - 2.4], landing),
    };
    if (mark.verdict === 'yes') return [jump];
    const sag = (depth: number, inset: number) =>
      `M${gapStart - inset} ${a[1] + 0.2}C${gapStart + 1} ${a[1] + depth} ${gapEnd - 1} ${a[1] + depth} ${gapEnd + inset} ${b[1] + 0.2}`;
    return [
      {
        key: `${key}-roots`,
        className: 'metrics-roots',
        d: `${sag(0.9, 0.3)}${sag(1.3, 0.1)}`,
      },
      jump,
    ];
  }

  // Heights: up and landing, up and falling short against the wall, or down.
  if (mark.verdict === 'no') {
    const wall: Point = [gapEnd - 0.08, b[1] + 0.9];
    return [
      {
        key: `${key}-jump`,
        className: 'metrics-jump metrics-jump--short',
        d: jumpPath(takeOff, [middle - 0.3, a[1] - 1.7], wall),
      },
      {
        key: `${key}-cross`,
        className: 'metrics-cross',
        d: cross([gapEnd - 0.55, b[1] + 0.25]),
      },
    ];
  }
  const lift = mark.tiles > 0 ? 1.2 : 0.8;
  return [
    {
      key: `${key}-jump`,
      className: 'metrics-jump',
      d: jumpPath(takeOff, [middle, Math.min(a[1], b[1]) - lift], landing),
    },
  ];
}

/**
 * Columns for the labels under a drawing, in tiles: each runs from the
 * middle of one platform to the middle of the next, so its label sits
 * centred under the gap, and as wide as it can be without meeting the
 * next one. The first and last columns are the edges, left empty.
 */
export function labelColumns({ width, platforms }: Strip): string {
  const middles = platforms.map(([x]) => x + PLATFORM / 2);
  const edges = [0, ...middles, width];
  return edges
    .slice(1)
    .map((edge, i) => `minmax(0, ${round(edge - edges[i])}fr)`)
    .join(' ');
}

const VERDICT_SIGN: Record<TraversalMark['verdict'], string> = {
  yes: '✓',
  no: '✕',
  marked: '≈',
};

interface DrawingProps {
  title: string;
  marks: TraversalMark[];
  kind: 'gap' | 'height';
  strip: Strip;
}

/**
 * The two drawings: gaps between platforms at one height, then platforms
 * stepping up and down. Both get the same sky and ground, so side by side
 * they read as one strip of level at one scale.
 */
export function stripsFor(gaps: TraversalMark[], heights: TraversalMark[]) {
  const rises = heights.map((mark) => mark.tiles);
  return {
    gaps: layoutStrip(
      gaps.map((mark) => mark.tiles),
      gaps.map(() => 0),
      levelsOf(rises),
    ),
    heights: layoutStrip(
      heights.map(() => STEP_GAP),
      rises,
    ),
  };
}

/** One side view: the grid, the platforms, and a jump or a cross over each gap. */
function Drawing({ title, marks, kind, strip }: DrawingProps) {
  const { width, height, platforms } = strip;

  const grid: string[] = [];
  for (let x = MARGIN; x <= width; x += 1) grid.push(`M${x} 0V${height}`);
  for (let y = HEADROOM % 1; y <= height; y += 1) grid.push(`M0 ${y}H${width}`);

  return (
    <div className="metrics-drawing" style={{ flexGrow: width }}>
      <p className="metrics-drawing-title">{title}</p>
      <svg
        className="metrics-drawing-svg"
        viewBox={`0 0 ${width} ${height}`}
        focusable="false"
      >
        <path className="metrics-grid" d={grid.join('')} />
        {platforms.map(([x, top]) => (
          <rect
            key={`${x}-${top}`}
            className="metrics-platform"
            x={x}
            y={top}
            width={PLATFORM}
            height={height - top + 0.1}
          />
        ))}
        {marks.flatMap((mark, i) =>
          marksFor(mark, platforms[i], platforms[i + 1], kind).map((drawn) => (
            <path key={drawn.key} className={drawn.className} d={drawn.d} />
          )),
        )}
      </svg>
      <div
        className="metrics-drawing-labels"
        style={{ gridTemplateColumns: labelColumns(strip) }}
      >
        {marks.map((mark) => (
          <span key={mark.value} className="metrics-drawing-label">
            <span className="metrics-drawing-value">{mark.value}</span>
            <span className="metrics-drawing-verdict">
              <span className={`metrics-sign metrics-sign--${mark.verdict}`}>
                {VERDICT_SIGN[mark.verdict]}
              </span>{' '}
              {mark.label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

interface MetricsSheetProps {
  sheet: SheetData;
}

/**
 * The hard numbers a game's levels were built to: two side views of the
 * traversal limits on the tile grid, then every rule in groups. The views
 * are drawing only; the rules below say everything they show.
 */
export default function MetricsSheet({ sheet }: MetricsSheetProps) {
  const text = t(useLang()).portfolio;
  const strips = stripsFor(sheet.gaps, sheet.heights);

  return (
    <div className="metrics-sheet">
      <h3 className="metrics-sheet-title">{sheet.title}</h3>
      <p className="metrics-sheet-intro">{sheet.intro}</p>
      <div className="metrics-drawings" aria-hidden="true">
        <Drawing
          title={text.metricGaps}
          marks={sheet.gaps}
          kind="gap"
          strip={strips.gaps}
        />
        <Drawing
          title={text.metricHeights}
          marks={sheet.heights}
          kind="height"
          strip={strips.heights}
        />
        <p className="metrics-drawings-scale">{sheet.scale}</p>
      </div>
      <div className="metrics-groups">
        {sheet.groups.map((group) => (
          <div key={group.title} className="metrics-group">
            <h4 className="metrics-group-title">{group.title}</h4>
            <dl className="metrics-rules">
              {group.rules.map((rule) => (
                <div key={rule.metric} className="metrics-rule">
                  <dt className="metrics-rule-metric">{rule.metric}</dt>
                  <dd className="metrics-rule-text">{rule.rule}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
