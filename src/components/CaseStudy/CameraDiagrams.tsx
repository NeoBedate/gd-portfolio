import type { CameraDiagrams as DiagramsData } from '@/content/en/projects';

/*
 * Two schematic drawings, each on a 320 × 196 canvas: how a shot is framed
 * on screen, and the two arena rigs seen from above. They show ideas, not
 * measurements, and every label is repeated in the figure's caption.
 */
const WIDTH = 320;
const HEIGHT = 196;

type Point = [number, number];

/** The screen, and the soft-edge band inside it, inset by a fifth. */
const SCREEN = { x: 8, y: 8, w: 304, h: 171 };
const INNER = {
  x: SCREEN.x + SCREEN.w * 0.2,
  y: SCREEN.y + SCREEN.h * 0.2,
  w: SCREEN.w * 0.6,
  h: SCREEN.h * 0.6,
};
const CENTRE: Point = [SCREEN.x + SCREEN.w / 2, SCREEN.y + SCREEN.h / 2];

/** Fifteen entities scattered around the pivot, clear of the labels. */
const ENTITIES: Point[] = [
  [100, 64],
  [128, 58],
  [150, 66],
  [174, 62],
  [200, 60],
  [228, 70],
  [90, 92],
  [118, 84],
  [208, 102],
  [236, 94],
  [104, 116],
  [132, 108],
  [184, 116],
  [222, 122],
  [150, 122],
];

const rect = ({ x, y, w, h }: typeof SCREEN) => `M${x} ${y}h${w}v${h}h${-w}Z`;

/** A straight arrow from `from` to `to`, with a head at `to` (and at `from` if both). */
function arrow(from: Point, to: Point, both = false): string {
  const head = ([x, y]: Point, [px, py]: Point) => {
    const angle = Math.atan2(y - py, x - px);
    const wing = (turn: number) => {
      const a = angle + Math.PI + turn;
      return `${(x + 6 * Math.cos(a)).toFixed(1)} ${(y + 6 * Math.sin(a)).toFixed(1)}`;
    };
    return `M${wing(0.5)}L${x} ${y}L${wing(-0.5)}`;
  };
  return `M${from[0]} ${from[1]}L${to[0]} ${to[1]}${head(to, from)}${both ? head(from, to) : ''}`;
}

function Framing({ labels }: { labels: DiagramsData['framing'] }) {
  const [cx, cy] = CENTRE;
  return (
    <svg
      className="camera-diagram-svg"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="camera-soft-band"
        d={`${rect(SCREEN)}${rect(INNER)}`}
        fillRule="evenodd"
      />
      <path className="camera-screen" d={rect(SCREEN)} />
      <path className="camera-soft-edge" d={rect(INNER)} />
      <path
        className="camera-arrow"
        d={`${arrow([52, cy], [22, cy])}${arrow([268, cy], [298, cy])}`}
      />
      <path className="camera-arrow" d={arrow([256, 152], [300, 172], true)} />
      {ENTITIES.map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          className="camera-entity"
          cx={x}
          cy={y}
          r={3.2}
        />
      ))}
      <path
        className="camera-pivot"
        d={`M${cx - 12} ${cy}h24M${cx} ${cy - 12}v24`}
      />
      <circle className="camera-pivot" cx={cx} cy={cy} r={4.5} />
      <text className="camera-label" x={cx + 9} y={cy - 7}>
        {labels.pivot}
      </text>
      <text className="camera-label" x={18} y={29}>
        {labels.softEdges}
      </text>
      <text className="camera-label" x={248} y={168} textAnchor="end">
        {labels.zoom}
      </text>
      <text className="camera-label" x={cx} y={139} textAnchor="middle">
        {labels.entities}
      </text>
    </svg>
  );
}

/** One arena seen from above, with a camera below it whose view just touches its near corners. */
function Rig({
  left,
  title,
  arena,
  dolly,
}: {
  left: number;
  title: string;
  arena: string;
  dolly: boolean;
}) {
  const box = { x: left + 28, y: 40, w: 100, h: 64 };
  const camera: Point = [left + 78, dolly ? 166 : 172];
  const nearLeft: Point = [box.x, box.y + box.h];
  const nearRight: Point = [box.x + box.w, box.y + box.h];
  const reach = (corner: Point): Point => [
    corner[0] + (corner[0] - camera[0]) * 0.3,
    corner[1] + (corner[1] - camera[1]) * 0.3,
  ];
  const [cx, cy] = camera;
  const rail = `M${left + 10} ${cy - 22}Q${cx} ${cy + 26} ${left + 146} ${cy - 22}`;

  return (
    <g>
      <text className="camera-title" x={left + 78} y={24} textAnchor="middle">
        {title}
      </text>
      <path className="camera-arena" d={rect(box)} />
      <text
        className="camera-label"
        x={box.x + box.w / 2}
        y={box.y + box.h / 2 + 4}
        textAnchor="middle"
      >
        {arena}
      </text>
      <path
        className="camera-view"
        d={`M${cx} ${cy}L${nearLeft[0]} ${nearLeft[1]}L${nearRight[0]} ${nearRight[1]}Z`}
      />
      <path
        className="camera-view-edge"
        d={`M${cx} ${cy}L${nearLeft[0]} ${nearLeft[1]}M${cx} ${cy}L${nearRight[0]} ${nearRight[1]}`}
      />
      <path
        className="camera-view-beyond"
        d={`M${nearLeft[0]} ${nearLeft[1]}L${reach(nearLeft).join(' ')}M${nearRight[0]} ${nearRight[1]}L${reach(nearRight).join(' ')}`}
      />
      {dolly && (
        <>
          <path className="camera-rail-ties" d={rail} />
          <path className="camera-rail" d={rail} />
          <path
            className="camera-arrow"
            d={arrow([cx + 16, cy + 10], [cx + 40, cy + 4])}
          />
        </>
      )}
      <rect
        className="camera-body"
        x={cx - 8}
        y={cy - 2}
        width={16}
        height={11}
        rx={2}
      />
      <path
        className="camera-body"
        d={`M${cx - 5} ${cy - 2}L${cx} ${cy - 8}L${cx + 5} ${cy - 2}Z`}
      />
    </g>
  );
}

function Rigs({ labels }: { labels: DiagramsData['rigs'] }) {
  return (
    <svg
      className="camera-diagram-svg"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      focusable="false"
    >
      <Rig
        left={0}
        title={labels.confiner}
        arena={labels.arena}
        dolly={false}
      />
      <Rig left={164} title={labels.dolly} arena={labels.arena} dolly />
    </svg>
  );
}

interface CameraDiagramsProps {
  diagrams: DiagramsData;
}

/**
 * How the cameras were set up, drawn as two schematics: framing on screen,
 * and the arena rigs from above. The drawings are hidden from screen
 * readers; each figure's caption says what it shows.
 */
export default function CameraDiagrams({ diagrams }: CameraDiagramsProps) {
  const { framing, rigs } = diagrams;
  return (
    <div className="camera-diagrams">
      <h3 className="camera-diagrams-title">{diagrams.title}</h3>
      <p className="camera-diagrams-note">{diagrams.note}</p>
      <div className="camera-diagrams-figures">
        <figure className="camera-diagram">
          <p className="camera-diagram-title">{framing.title}</p>
          <Framing labels={framing} />
          <figcaption className="game-detail-section-caption">
            {framing.caption}
          </figcaption>
        </figure>
        <figure className="camera-diagram">
          <p className="camera-diagram-title">{rigs.title}</p>
          <Rigs labels={rigs} />
          <figcaption className="game-detail-section-caption">
            {rigs.caption}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
