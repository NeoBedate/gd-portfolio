import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import MetricsSheet, {
  labelColumns,
  layoutStrip,
  stripsFor,
} from '@/components/CaseStudy/MetricsSheet';
import CaseStudyPage from '@/components/Pages/CaseStudyPage';
import type { MetricsSheet as SheetData } from '@/content/en/projects';

const sheet: SheetData = {
  title: 'Level metrics',
  intro: 'From our level design guide.',
  scale: 'Side view. One square is 1 tile.',
  gaps: [
    { tiles: 2, verdict: 'yes', value: '0–2 tiles', label: 'Fly across' },
    { tiles: 3, verdict: 'no', value: '3 tiles', label: 'Never' },
    { tiles: 4, verdict: 'marked', value: '4+ tiles', label: 'Over roots' },
  ],
  heights: [
    { tiles: 1, verdict: 'yes', value: '1 up', label: 'Fly up' },
    { tiles: 2, verdict: 'no', value: '2 up', label: 'Out of reach' },
    { tiles: -3, verdict: 'yes', value: '2+ down', label: 'Down only' },
  ],
  groups: [
    {
      title: 'Traversal',
      rules: [
        { metric: '0–2 tiles', rule: 'Any dragon flies across.' },
        { metric: 'Never 3 tiles', rule: 'So no gap looks maybe.' },
      ],
    },
    {
      title: 'Cameras',
      rules: [{ metric: 'At least 45°', rule: 'No horizons.' }],
    },
  ],
};

describe('MetricsSheet', () => {
  it('gives every rule, number first, under its group', () => {
    render(<MetricsSheet sheet={sheet} />);

    expect(
      screen.getByRole('heading', { level: 3, name: 'Level metrics' }),
    ).toBeInTheDocument();
    expect(screen.getByText('From our level design guide.')).toBeVisible();

    const groups = screen.getAllByRole('heading', { level: 4 });
    expect(groups.map((heading) => heading.textContent)).toEqual([
      'Traversal',
      'Cameras',
    ]);
    const traversal = groups[0].nextElementSibling as HTMLElement;
    expect(
      within(traversal)
        .getAllByRole('term')
        .map((term) => term.textContent),
    ).toEqual(['0–2 tiles', 'Never 3 tiles']);
    expect(within(traversal).getAllByRole('definition')[0].textContent).toBe(
      'Any dragon flies across.',
    );
  });

  it('hides the drawings from screen readers, with a label under each gap', () => {
    const { container } = render(<MetricsSheet sheet={sheet} />);

    const drawings = container.querySelector('.metrics-drawings');
    expect(drawings).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('svg')).toHaveLength(2);
    const labels = [
      ...container.querySelectorAll('.metrics-drawing-label'),
    ].map((label) => label.textContent);
    expect(labels).toEqual([
      '0–2 tiles✓ Fly across',
      '3 tiles✕ Never',
      '4+ tiles≈ Over roots',
      '1 up✓ Fly up',
      '2 up✕ Out of reach',
      '2+ down✓ Down only',
    ]);
  });

  it('jumps the gaps it may, crosses out the one it may not, and roots the wide one', () => {
    const { container } = render(<MetricsSheet sheet={sheet} />);
    const [gaps, heights] = container.querySelectorAll('svg');

    expect(gaps.querySelectorAll('.metrics-platform')).toHaveLength(4);
    expect(gaps.querySelectorAll('.metrics-jump')).toHaveLength(2);
    expect(gaps.querySelectorAll('.metrics-cross')).toHaveLength(1);
    expect(gaps.querySelectorAll('.metrics-roots')).toHaveLength(1);
    expect(heights.querySelectorAll('.metrics-jump--short')).toHaveLength(1);
    expect(heights.querySelectorAll('.metrics-cross')).toHaveLength(1);
  });
});

describe('MetricsSheet layout', () => {
  it('spaces platforms by their gaps and stacks them by their rises', () => {
    const strip = layoutStrip([2, 3], [0, 0]);
    expect(strip.platforms.map(([x]) => x)).toEqual([0.5, 4.5, 9.5]);
    expect(strip.width).toBe(12);

    const steps = layoutStrip([2, 2], [1, -2]);
    // Tops measured from the top edge: the highest platform sits highest.
    expect(steps.platforms.map(([, top]) => top)).toEqual([2.5, 1.5, 3.5]);
    expect(steps.height).toBe(1.5 + 2 + 1.5);
  });

  it('puts both drawings on one ground line at one scale', () => {
    const strips = stripsFor(sheet.gaps, sheet.heights);

    expect(strips.gaps.height).toBe(strips.heights.height);
    const ground = (strip: typeof strips.gaps) => strip.platforms[0][1];
    expect(ground(strips.gaps)).toBe(ground(strips.heights));
  });

  it('centres each label column under its gap', () => {
    const strip = layoutStrip([2, 3, 4], [0, 0, 0]);
    expect(labelColumns(strip)).toBe(
      'minmax(0, 1.5fr) minmax(0, 4fr) minmax(0, 5fr) minmax(0, 6fr) minmax(0, 1.5fr)',
    );
  });
});

describe('The Dragons metrics sheet', () => {
  it('sits in the level guidelines section, in English and Spanish', () => {
    const { unmount } = render(
      <CaseStudyPage slug="dragons-legends-of-the-nine-realms" lang="en" />,
    );
    const section = screen
      .getByRole('heading', {
        level: 2,
        name: 'Level Guidelines & modularization',
      })
      .closest('section') as HTMLElement;
    expect(
      within(section).getByRole('heading', {
        level: 3,
        name: 'Level design metrics',
      }),
    ).toBeInTheDocument();
    expect(within(section).getByText('Never 3 tiles')).toBeInTheDocument();
    unmount();

    render(
      <CaseStudyPage slug="dragons-legends-of-the-nine-realms" lang="es" />,
    );
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Métricas de diseño de niveles',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Nunca 3 casillas')).toBeInTheDocument();
  });
});
