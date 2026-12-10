import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import PipelineChart, {
  layoutTasks,
  scaleTicks,
} from '@/components/CaseStudy/PipelineChart';
import CaseStudyPage from '@/components/Pages/CaseStudyPage';
import projects, {
  type PipelineChart as ChartData,
} from '@/content/en/projects';

const chart: ChartData = {
  title: 'One level',
  intro: 'Planned days.',
  owners: { design: 'Design', art: 'Art', review: 'Review' },
  total: '10 days',
  tasks: [
    {
      name: 'Block',
      days: 4,
      duration: '4 days',
      owner: 'design',
      steps: 'Blockout.',
      review: 'First review',
    },
    {
      name: 'Dress',
      days: 3.5,
      duration: '3.5 days',
      owner: 'art',
      steps: 'Art pass.',
    },
    {
      name: 'Polish',
      days: 2.5,
      duration: '2.5 days',
      owner: 'design',
      steps: 'Polish.',
      review: 'Approval',
    },
  ],
};

describe('PipelineChart', () => {
  it('places the tasks one after another', () => {
    expect(layoutTasks(chart.tasks).map(({ start }) => start)).toEqual([
      0, 4, 7.5,
    ]);
    expect(scaleTicks(10)).toEqual([0, 5, 10]);
    expect(scaleTicks(12)).toEqual([0, 5, 10]);
  });

  it('says every task, its days, its owner and its review in text', () => {
    const { container } = render(<PipelineChart chart={chart} />);

    expect(
      screen.getByRole('heading', { level: 3, name: 'One level' }),
    ).toBeInTheDocument();
    const rows = [...container.querySelectorAll('ol > li.pipeline-task')];
    expect(
      rows.map((row) => row.querySelector('.pipeline-task-name')?.textContent),
    ).toEqual(['Block', 'Dress', 'Polish']);
    expect(
      rows.map((row) => row.querySelector('.pipeline-task-meta')?.textContent),
    ).toEqual(['4 days · Design', '3.5 days · Art', '2.5 days · Design']);
    expect(
      rows.map(
        (row) => row.querySelector('.pipeline-review')?.textContent ?? null,
      ),
    ).toEqual(['First review', null, 'Approval']);
    expect(screen.getByText('10 days')).toBeInTheDocument();
  });

  it('hides the bars and the scale, and sizes each bar by its days', () => {
    const { container } = render(<PipelineChart chart={chart} />);

    for (const track of container.querySelectorAll('.pipeline-track')) {
      expect(track).toHaveAttribute('aria-hidden', 'true');
    }
    expect(container.querySelector('.pipeline-scale')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    const bars = [...container.querySelectorAll<HTMLElement>('.pipeline-bar')];
    expect(bars.map((bar) => bar.style.left)).toEqual(['0%', '40%', '75%']);
    // One diamond on the track per review.
    expect(
      container.querySelectorAll('.pipeline-diamond-on-track'),
    ).toHaveLength(2);
  });
});

describe('The TMNT production pipeline', () => {
  it('adds up to the 20 planned days', () => {
    const tmnt = projects.find((p) => p.id === '12_tmnt');
    const pipeline = tmnt?.sections?.find((s) => s.pipeline)?.pipeline;
    expect(pipeline?.tasks.reduce((sum, task) => sum + task.days, 0)).toBe(20);
  });

  it('shows its text and chart, in English and Spanish', () => {
    const { unmount } = render(
      <CaseStudyPage slug="tmnt-mutants-unleashed" lang="en" />,
    );
    const section = screen
      .getByRole('heading', { level: 2, name: 'Production pipeline' })
      .closest('section') as HTMLElement;
    expect(
      within(section).getByText(/We wrote it down as 17 steps/),
    ).toBeInTheDocument();
    expect(
      within(section).getByRole('heading', {
        level: 3,
        name: 'One level, as planned',
      }),
    ).toBeInTheDocument();
    expect(
      within(section).getByText('3.5 days · Level Design'),
    ).toBeInTheDocument();
    unmount();

    render(<CaseStudyPage slug="tmnt-mutants-unleashed" lang="es" />);
    const es = screen
      .getByRole('heading', { level: 2, name: 'Pipeline de producción' })
      .closest('section') as HTMLElement;
    expect(
      within(es).getByText(/Lo pusimos por escrito en 17 pasos/),
    ).toBeInTheDocument();
    expect(
      within(es).getByText('3,5 días · Diseño de Niveles'),
    ).toBeInTheDocument();
  });
});
