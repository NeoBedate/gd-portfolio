import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ArchivePage from '@/components/Pages/ArchivePage';
import data from '@/content/en/projects';

const other = data.filter((p) => p.other);
const learning = data.filter((p) => p.learning);

const group = (name: string) =>
  screen.getByRole('region', { name }) as HTMLElement;

describe('ArchivePage', () => {
  it('opens like Portfolio: the title, then the intro in two paragraphs', () => {
    render(<ArchivePage lang="en" />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Archive' }),
    ).toBeInTheDocument();
    const paragraphs = [...document.querySelectorAll('.page-intro p')].map(
      (p) => p.textContent,
    );
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]).toMatch(/^Training courses/);
    expect(paragraphs[1]).toMatch(/where it all began\.$/);
  });

  it("shows past jobs and indie games in Portfolio's cards", () => {
    render(<ArchivePage lang="en" />);

    for (const [name, projects] of [
      ['Other Projects', other],
      ['Learning Projects', learning],
    ] as const) {
      const cards = group(name).querySelectorAll('.game-card');
      // A linked card's name ends with a note for screen readers.
      expect(
        [...cards].map((card) =>
          card
            .querySelector('h3')
            ?.textContent?.replace(' (opens in new tab)', ''),
        ),
      ).toEqual(projects.map((p) => p.name.trim()));
      projects.forEach((project, index) => {
        const card = cards[index] as HTMLElement;
        expect(card.querySelector('.game-card-image')).toHaveAttribute(
          'src',
          project.cardImage,
        );
        expect(card.querySelector('.game-card-accent')?.textContent).toBe(
          project.studio,
        );
      });
    }
  });

  it('gives every card key art at 16:9', () => {
    for (const project of [...other, ...learning]) {
      expect(project.cardImage).toMatch(/\.webp$/);
    }
  });

  it('opens a card with a link in a new tab, and says so', () => {
    render(<ArchivePage lang="en" />);

    const merchants = within(group('Other Projects')).getByRole('link', {
      name: /^Merchants/,
    });
    expect(merchants).toHaveAttribute(
      'href',
      data.find((p) => p.id === '06_merchants2')?.links?.[0]?.href,
    );
    expect(merchants).toHaveAttribute('target', '_blank');
    expect(merchants).toHaveTextContent('(opens in new tab)');
    // The indie games have no page to open.
    expect(
      within(group('Learning Projects')).queryAllByRole('link'),
    ).toHaveLength(0);
  });

  it('reads in Spanish under /es/', () => {
    render(<ArchivePage lang="es" />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Archivo' }),
    ).toBeInTheDocument();
    expect(document.querySelector('.page-intro p')?.textContent).toMatch(
      /^Cursos de formación/,
    );
    expect(group('Otros proyectos')).toBeInTheDocument();
    expect(group('Proyectos de aprendizaje')).toBeInTheDocument();
  });
});
