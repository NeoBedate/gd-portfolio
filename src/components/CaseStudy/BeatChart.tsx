'use client';

import { useId } from 'react';

import { t } from '@/data/i18n/ui';
import type { BeatChart as ChartData } from '@/data/projects';
import { useLang } from '@/hooks/useLang';

const MAX_INTENSITY = 5;

/** Seconds as m:ss. */
export function clock(seconds: number): string {
  const whole = Math.round(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

/** Tick marks every 15 seconds, up to the end of the last beat. */
export function ticksFor(total: number, step = 15): number[] {
  const ticks: number[] = [];
  for (let s = 0; s <= total; s += step) ticks.push(s);
  return ticks;
}

const percent = (fraction: number) => `${Number((fraction * 100).toFixed(2))}%`;

interface BeatChartProps {
  chart: ChartData;
}

/**
 * A mission's intensity over time: one bar per beat, as wide as the beat
 * lasts and as tall as its rating. The bars are drawing only; the list
 * below carries the same information for screen readers and in print.
 */
export default function BeatChart({ chart }: BeatChartProps) {
  const text = t(useLang()).portfolio;
  const titleId = useId();
  const total = chart.beats.at(-1)?.end ?? 0;
  if (total <= 0) return null;

  const describe = (index: number) => {
    const beat = chart.beats[index];
    return `${index + 1}. ${beat.label}: ${clock(beat.start)}–${clock(beat.end)}, ${text.intensity.toLowerCase()} ${beat.intensity}/${MAX_INTENSITY}`;
  };

  return (
    <figure className="beat-chart" aria-labelledby={titleId}>
      <h3 id={titleId} className="beat-chart-title">
        {chart.title}
      </h3>
      <div className="beat-chart-frame" aria-hidden="true">
        <span className="beat-chart-axis-title">{text.intensity}</span>
        <div className="beat-chart-plot">
          {Array.from({ length: MAX_INTENSITY }, (_, i) => i + 1).map(
            (level) => (
              <span
                key={level}
                className="beat-chart-gridline"
                style={{ bottom: percent(level / MAX_INTENSITY) }}
              >
                <span className="beat-chart-level">{level}</span>
              </span>
            ),
          )}
          {chart.beats.map((beat, index) => (
            <span
              key={beat.label}
              className="beat-chart-bar"
              title={describe(index)}
              style={{
                left: percent(beat.start / total),
                width: percent((beat.end - beat.start) / total),
                height: percent(beat.intensity / MAX_INTENSITY),
              }}
            >
              <span className="beat-chart-number">{index + 1}</span>
            </span>
          ))}
        </div>
        <div className="beat-chart-ticks">
          {ticksFor(total).map((tick) => (
            <span
              key={tick}
              className={
                tick === total
                  ? 'beat-chart-tick beat-chart-tick--end'
                  : 'beat-chart-tick'
              }
              style={{ left: percent(tick / total) }}
            >
              {clock(tick)}
            </span>
          ))}
        </div>
      </div>
      <ol className="beat-chart-list">
        {chart.beats.map((beat, index) => (
          <li key={beat.label} className="beat-chart-list-item">
            <span className="beat-chart-list-number" aria-hidden="true">
              {index + 1}
            </span>
            <span>
              {beat.label}{' '}
              <span className="beat-chart-list-meta">
                {clock(beat.start)}–{clock(beat.end)} · {text.intensity}{' '}
                {beat.intensity}/{MAX_INTENSITY}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="game-detail-section-caption">
        {chart.caption}
      </figcaption>
    </figure>
  );
}
