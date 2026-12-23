import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { skillGroups } from '@/content/en/experience';

import Skills from '../../Experience/Skills';

const groupTitles = () =>
  [...document.querySelectorAll('.tag-group-title')].map(
    (el) => el.textContent,
  );

describe('Skills', () => {
  it('renders the section with its title', () => {
    render(<Skills groups={skillGroups} />);

    expect(
      screen.getByRole('heading', { name: 'Skills', level: 2 }),
    ).toBeInTheDocument();
  });

  it('shows every group, each headed one level below the section', () => {
    render(<Skills groups={skillGroups} />);

    expect(groupTitles()).toEqual(skillGroups.map((group) => group.name));
    for (const title of document.querySelectorAll('.tag-group-title')) {
      expect(title.tagName).toBe('H3');
    }
  });

  it('lists every skill as a tag', () => {
    render(<Skills groups={skillGroups} />);

    const count = skillGroups.reduce((n, g) => n + g.skills.length, 0);
    expect(document.querySelectorAll('.skill-tag')).toHaveLength(count);
    expect(screen.getByText('Blockout')).toBeInTheDocument();
    expect(screen.getByText('Communication')).toBeInTheDocument();
  });

  it('translates the groups and the skills in Spanish', () => {
    render(<Skills groups={skillGroups} lang="es" />);

    expect(
      screen.getByRole('heading', { name: 'Habilidades', level: 2 }),
    ).toBeInTheDocument();
    expect(groupTitles()).toEqual([
      'Diseño de niveles',
      'Diseño de juego',
      'Producción',
      'Liderazgo',
    ]);
    expect(screen.getByText('Arenas de combate')).toBeInTheDocument();
    expect(screen.getByText('Comunicación')).toBeInTheDocument();
  });
});
