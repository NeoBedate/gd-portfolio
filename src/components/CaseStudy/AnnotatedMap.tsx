'use client';

import ProjectMedia from '@/components/Projects/ProjectMedia';
import type {
  MapAnnotation,
  AnnotatedMap as MapData,
} from '@/content/en/projects';
import { useLang } from '@/hooks/useLang';
import { t } from '@/lib/ui';

/** Where a mark's number goes: a route's start, an area's centre, or the point itself. */
export function anchorOf(annotation: MapAnnotation): [number, number] {
  const { kind, points } = annotation;
  if (kind !== 'arena') return points[0];
  const sum = points.reduce(([x, y], [px, py]) => [x + px, y + py], [0, 0]);
  return [sum[0] / points.length, sum[1] / points.length];
}

/** A fraction as a CSS percentage, rounded so the markup stays short. */
const percent = (fraction: number) => `${Number((fraction * 100).toFixed(2))}%`;

interface AnnotatedMapProps {
  map: MapData;
}

/**
 * A top-down view of a level with routes and areas drawn over it and a
 * number on each mark. The numbered key below says what each mark is, so
 * the drawing itself is hidden from screen readers.
 */
export default function AnnotatedMap({ map }: AnnotatedMapProps) {
  const text = t(useLang()).portfolio;
  const { width, height } = map;
  const coords = (points: Array<[number, number]>) =>
    points.map(([x, y]) => `${x * width},${y * height}`).join(' ');

  return (
    <figure className="annotated-map">
      <div
        className="annotated-map-frame"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <ProjectMedia
          src={map.image}
          alt={map.alt}
          width={width}
          height={height}
          className="annotated-map-image"
        />
        <svg
          className="annotated-map-overlay"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {map.annotations.map((annotation) => {
            const key = `${annotation.kind}-${annotation.label}`;
            if (annotation.kind === 'arena') {
              return (
                <polygon
                  key={key}
                  className="annotated-map-arena"
                  points={coords(annotation.points)}
                />
              );
            }
            if (
              annotation.kind === 'route' ||
              annotation.kind === 'alt-route'
            ) {
              return (
                <g key={key}>
                  <polyline
                    className="annotated-map-casing"
                    points={coords(annotation.points)}
                  />
                  <polyline
                    className={`annotated-map-${annotation.kind}`}
                    points={coords(annotation.points)}
                  />
                </g>
              );
            }
            return null;
          })}
        </svg>
        {map.annotations.map((annotation, index) => {
          const [x, y] = anchorOf(annotation);
          return (
            <span
              key={`${annotation.kind}-${annotation.label}`}
              className={`annotated-map-badge annotated-map-badge--${annotation.kind}`}
              style={{ left: percent(x), top: percent(y) }}
              aria-hidden="true"
            >
              {index + 1}
            </span>
          );
        })}
      </div>
      <ol className="annotated-map-key" aria-label={text.mapKey}>
        {map.annotations.map((annotation, index) => (
          <li
            key={`${annotation.kind}-${annotation.label}`}
            className="annotated-map-key-item"
          >
            <span
              className={`annotated-map-badge annotated-map-badge--${annotation.kind}`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            {annotation.label}
          </li>
        ))}
      </ol>
      <figcaption className="game-detail-section-caption">
        {map.caption}
      </figcaption>
    </figure>
  );
}
