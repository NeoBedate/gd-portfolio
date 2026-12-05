import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import data from '@/content/en/projects';
import { caseStudyPath, legacyHash } from '@/lib/caseStudyLinks';

import ProjectList from '../../Projects/ProjectList';

const replace = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace, push: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/portfolio/',
}));

const projects = data.filter((p) => p.selected);

describe('case-study links', () => {
  it('builds the page path from a slug', () => {
    expect(caseStudyPath('tmnt-mutants-unleashed')).toBe(
      '/portfolio/tmnt-mutants-unleashed/',
    );
  });

  it('keeps the old hash of each game: its id without the sort prefix', () => {
    expect(legacyHash('12_tmnt')).toBe('tmnt');
    expect(legacyHash('11_dragons')).toBe('dragons');
  });
});

describe('ProjectList', () => {
  it('links every card to its game page', () => {
    render(<ProjectList projects={projects} />);

    const links = [...document.querySelectorAll('.game-card-link')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      // next/link drops the trailing slash in tests; the export adds it back.
      projects.map((p) => `/portfolio/${p.slug}`),
    );
  });

  it('opens with the title and the intro, in two paragraphs', () => {
    render(<ProjectList projects={projects} />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Portfolio' }),
    ).toBeInTheDocument();
    const paragraphs = [...document.querySelectorAll('.page-intro p')].map(
      (p) => p.textContent,
    );
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]).toMatch(/^Ninja turtles, dragons/);
    expect(paragraphs[1]).toMatch(/what I'd do differently next time\.$/);
  });

  it('heads each card with its game, under its dimensions, genre and year', () => {
    render(<ProjectList projects={projects} />);

    const cards = document.querySelectorAll<HTMLElement>('.game-card');
    expect(cards).toHaveLength(projects.length);
    projects.forEach((project, index) => {
      const card = cards[index];
      expect(card.querySelector('h3')?.textContent).toBe(project.name.trim());
      expect(card.querySelector('.game-card-meta')?.textContent).toContain(
        `${project.dimensions} · ${project.genre}`,
      );
      expect(card.querySelector('.game-card-accent')?.textContent).toBe(
        project.studio,
      );
      expect(card.querySelector('.game-card-image')).toHaveAttribute(
        'src',
        project.cardImage,
      );
    });
  });

  it('loads the card art lazily, so prefetching the page preloads none of it', () => {
    render(<ProjectList projects={projects} />);

    for (const image of document.querySelectorAll('.game-card-image')) {
      expect(image).toHaveAttribute('loading', 'lazy');
    }
  });

  it('ends with a button to the Archive that says what is there', () => {
    render(<ProjectList projects={projects} />);

    const link = screen.getByRole('link', { name: /see the archive/i });
    expect(link).toHaveAttribute('href', '/archive');
    expect(link).toHaveAccessibleDescription(
      'Past professional projects and indie development',
    );
  });
});

describe('ProjectList: old /portfolio/#game links', () => {
  beforeEach(() => {
    replace.mockClear();
  });

  afterEach(() => {
    window.location.hash = '';
  });

  it('sends #dragons to the Dragons page', () => {
    window.location.hash = '#dragons';
    render(<ProjectList projects={projects} />);

    expect(replace).toHaveBeenCalledWith(
      '/portfolio/dragons-legends-of-the-nine-realms/',
    );
  });

  it('stays put without a hash', () => {
    render(<ProjectList projects={projects} />);

    expect(replace).not.toHaveBeenCalled();
  });

  it('ignores a hash that names no game', () => {
    window.location.hash = '#nope';
    render(<ProjectList projects={projects} />);

    expect(replace).not.toHaveBeenCalled();
  });
});
