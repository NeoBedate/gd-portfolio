import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import BeatChart, { clock, ticksFor } from '@/components/CaseStudy/BeatChart';
import type { BeatChart as ChartData } from '@/content/en/projects';

const chart: ChartData = {
  title: 'A mission, beat by beat',
  caption: 'Times from a development build.',
  beats: [
    { label: 'Run in', start: 0, end: 20, intensity: 1 },
    { label: 'Boss fight', start: 20, end: 60, intensity: 5 },
    { label: 'Aftermath', start: 60, end: 80, intensity: 2 },
  ],
};

describe('BeatChart', () => {
  it('names the chart and lists every beat with its times and rating', () => {
    render(<BeatChart chart={chart} />);

    expect(
      screen.getByRole('figure', { name: 'A mission, beat by beat' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Times from a development build.'),
    ).toBeInTheDocument();
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual([
      '1Run in 0:00–0:20 · Intensity 1/5',
      '2Boss fight 0:20–1:00 · Intensity 5/5',
      '3Aftermath 1:00–1:20 · Intensity 2/5',
    ]);
  });

  it('sizes each bar by duration and rating, and hides the drawing', () => {
    const { container } = render(<BeatChart chart={chart} />);

    const frame = container.querySelector('.beat-chart-frame');
    expect(frame).toHaveAttribute('aria-hidden', 'true');
    const bars = container.querySelectorAll<HTMLElement>('.beat-chart-bar');
    expect(bars).toHaveLength(3);
    expect(bars[1].style.left).toBe('25%');
    expect(bars[1].style.width).toBe('50%');
    expect(bars[1].style.height).toBe('100%');
    expect(bars[0].style.height).toBe('20%');
    expect(bars[1]).toHaveAttribute(
      'title',
      '2. Boss fight: 0:20–1:00, intensity 5/5',
    );
  });

  it('right-aligns a tick only when it falls at the very end', () => {
    const { container, rerender } = render(<BeatChart chart={chart} />);
    expect(container.querySelector('.beat-chart-tick--end')).toBeNull();

    const ending = {
      ...chart,
      beats: [...chart.beats.slice(0, 2), { ...chart.beats[2], end: 90 }],
    };
    rerender(<BeatChart chart={ending} />);
    expect(container.querySelector('.beat-chart-tick--end')?.textContent).toBe(
      '1:30',
    );
  });

  it('formats times and places a tick every 15 seconds', () => {
    expect(clock(0)).toBe('0:00');
    expect(clock(75)).toBe('1:15');
    expect(ticksFor(80)).toEqual([0, 15, 30, 45, 60, 75]);
  });
});
