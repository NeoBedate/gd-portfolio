import type { CSSProperties } from 'react';

import type {
  PipelineChart as ChartData,
  PipelineTask,
} from '@/content/en/projects';

/** Days between gridlines on the scale. */
const TICK_DAYS = 5;

export interface PlacedTask {
  task: PipelineTask;
  /** The day the task starts, counting from the level's first day. */
  start: number;
}

/** Places the tasks one after another on a shared day scale. */
export function layoutTasks(tasks: PipelineTask[]): PlacedTask[] {
  let day = 0;
  return tasks.map((task) => {
    const start = day;
    day += task.days;
    return { task, start };
  });
}

/** The days on the scale: every TICK_DAYS, from 0 to the last full tick. */
export function scaleTicks(totalDays: number): number[] {
  const count = Math.floor(totalDays / TICK_DAYS) + 1;
  return Array.from({ length: count }, (_, i) => i * TICK_DAYS);
}

interface PipelineChartProps {
  chart: ChartData;
}

/**
 * A level's pipeline as planned: one row per task, each with its text on
 * the left and its bar on a shared day scale on the right (stacked on
 * narrow screens). Diamonds mark the reviews that close a task. The bars
 * are hidden from screen readers; each row's text says the same.
 */
export default function PipelineChart({ chart }: PipelineChartProps) {
  const placed = layoutTasks(chart.tasks);
  const totalDays = chart.tasks.reduce((sum, task) => sum + task.days, 0);
  const ticks = scaleTicks(totalDays);
  const at = (day: number) => `${(day / totalDays) * 100}%`;

  const gridlines = ticks.map((day) => (
    <span key={day} className="pipeline-gridline" style={{ left: at(day) }} />
  ));

  return (
    <div className="pipeline-chart">
      <h3 className="pipeline-chart-title">{chart.title}</h3>
      <p className="pipeline-chart-intro">{chart.intro}</p>
      <ul className="pipeline-legend">
        <li>
          <span className="pipeline-swatch" data-owner="design" />
          {chart.owners.design}
        </li>
        <li>
          <span className="pipeline-swatch" data-owner="art" />
          {chart.owners.art}
        </li>
        <li>
          <span className="pipeline-diamond" />
          {chart.owners.review}
        </li>
      </ul>
      <div className="pipeline-row pipeline-scale" aria-hidden="true">
        <div className="pipeline-axis">
          {ticks.map((day) => (
            <span key={day} className="pipeline-tick" style={{ left: at(day) }}>
              {day}
            </span>
          ))}
        </div>
      </div>
      <ol className="pipeline-tasks">
        {placed.map(({ task, start }) => {
          const bar: CSSProperties = {
            left: at(start),
            width: `calc(${at(task.days)} - 2px)`,
          };
          return (
            <li
              key={task.name}
              className="pipeline-row pipeline-task"
              data-owner={task.owner}
            >
              <div className="pipeline-task-text">
                <p className="pipeline-task-name">{task.name}</p>
                <p className="pipeline-task-meta">
                  {task.duration} · {chart.owners[task.owner]}
                </p>
                <p className="pipeline-task-steps">{task.steps}</p>
              </div>
              <div className="pipeline-track" aria-hidden="true">
                {gridlines}
                <span className="pipeline-bar" style={bar} />
                {task.review && (
                  <span
                    className="pipeline-diamond pipeline-diamond-on-track"
                    style={{ left: at(start + task.days) }}
                  />
                )}
              </div>
              {task.review && (
                <p className="pipeline-review">
                  <span className="pipeline-diamond" aria-hidden="true" />
                  {task.review}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <p className="pipeline-total">{chart.total}</p>
    </div>
  );
}
