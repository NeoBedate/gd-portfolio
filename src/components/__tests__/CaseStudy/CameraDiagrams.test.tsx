import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import CameraDiagrams from '@/components/CaseStudy/CameraDiagrams';
import CaseStudyPage from '@/components/Pages/CaseStudyPage';
import type { CameraDiagrams as DiagramsData } from '@/content/en/projects';

const diagrams: DiagramsData = {
  title: 'Camera setup',
  note: 'Schematic, not to scale.',
  framing: {
    title: 'Framing',
    pivot: 'Pivot',
    softEdges: 'Soft edges',
    zoom: 'Zoom',
    entities: 'Up to 15 entities',
    caption: 'The pivot anchors the action.',
  },
  rigs: {
    title: 'Rigs',
    arena: 'Arena',
    confiner: 'Confiner',
    dolly: 'Dolly',
    caption: 'Either way, the view touches the arena.',
  },
};

describe('CameraDiagrams', () => {
  it('captions both drawings and says they are schematic', () => {
    render(<CameraDiagrams diagrams={diagrams} />);

    expect(
      screen.getByRole('heading', { level: 3, name: 'Camera setup' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Schematic, not to scale.')).toBeInTheDocument();
    expect(
      screen
        .getAllByRole('figure')
        .map((figure) => figure.querySelector('figcaption')?.textContent),
    ).toEqual([
      'The pivot anchors the action.',
      'Either way, the view touches the arena.',
    ]);
  });

  it('hides the drawings, labels and all, from screen readers', () => {
    const { container } = render(<CameraDiagrams diagrams={diagrams} />);

    const drawings = container.querySelectorAll('svg');
    expect(drawings).toHaveLength(2);
    for (const svg of drawings) {
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    }
    const [framing, rigs] = drawings;
    expect(framing.querySelectorAll('.camera-entity')).toHaveLength(15);
    expect(
      [...framing.querySelectorAll('text')].map((text) => text.textContent),
    ).toEqual(['Pivot', 'Soft edges', 'Zoom', 'Up to 15 entities']);
    expect(
      [...rigs.querySelectorAll('.camera-title')].map((t) => t.textContent),
    ).toEqual(['Confiner', 'Dolly']);
    // Only the dolly runs on a rail.
    expect(rigs.querySelectorAll('.camera-rail')).toHaveLength(1);
  });
});

describe('The TMNT camera section', () => {
  it('shows its text, clips and diagrams, in English and Spanish', () => {
    const { unmount } = render(
      <CaseStudyPage slug="tmnt-mutants-unleashed" lang="en" />,
    );
    const section = screen
      .getByRole('heading', { level: 2, name: 'Camera work' })
      .closest('section') as HTMLElement;
    expect(
      within(section).getByText(/we took a hybrid approach to cameras/),
    ).toBeInTheDocument();
    expect(
      within(section).getByRole('heading', {
        level: 3,
        name: 'How the cameras were set up',
      }),
    ).toBeInTheDocument();
    expect(within(section).getAllByRole('figure').length).toBeGreaterThan(2);
    unmount();

    render(<CaseStudyPage slug="tmnt-mutants-unleashed" lang="es" />);
    const es = screen
      .getByRole('heading', { level: 2, name: 'Cámaras' })
      .closest('section') as HTMLElement;
    expect(
      within(es).getByText(/optamos por un enfoque híbrido/),
    ).toBeInTheDocument();
    expect(within(es).getByText('Esquema, no a escala.')).toBeInTheDocument();
  });
});
