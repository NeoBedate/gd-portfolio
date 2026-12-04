import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Tools from '../../Experience/Tools';

const mockCategories = [
  { name: 'Languages', color: '#6968b3' },
  { name: 'ML Engineering', color: '#37b1f5' },
  { name: 'Web Development', color: '#40494e' },
  { name: 'Empty', color: '#000000' },
];

const mockTools = [
  { title: 'Python', competency: 5, category: ['Languages', 'ML Engineering'] },
  {
    title: 'TypeScript',
    competency: 5,
    category: ['Languages', 'Web Development'],
  },
  {
    title: 'JavaScript',
    competency: 4,
    category: ['Languages', 'Web Development'],
  },
  { title: 'PyTorch', competency: 4, category: ['ML Engineering'] },
  { title: 'React', competency: 3, category: ['Web Development'] },
];

const groupTitles = () =>
  [...document.querySelectorAll('.tag-group-title')].map(
    (el) => el.textContent,
  );

describe('Tools', () => {
  it('renders the section with its title', () => {
    render(<Tools tools={mockTools} categories={mockCategories} />);

    expect(
      screen.getByRole('heading', { name: 'Tools', level: 2 }),
    ).toBeInTheDocument();
  });

  it('has no filter: every category shows at once', () => {
    render(<Tools tools={mockTools} categories={mockCategories} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(groupTitles()).toEqual([
      'Languages',
      'ML Engineering',
      'Web Development',
    ]);
  });

  it('leaves out a category with no tools', () => {
    render(<Tools tools={mockTools} categories={mockCategories} />);

    expect(groupTitles()).not.toContain('Empty');
  });

  it('lists a tool under each of its categories', () => {
    render(<Tools tools={mockTools} categories={mockCategories} />);

    expect(screen.getAllByText('Python')).toHaveLength(2);
    expect(screen.getAllByText('React')).toHaveLength(1);
  });

  it('heads each group one level below the section', () => {
    render(<Tools tools={mockTools} categories={mockCategories} />);

    for (const title of document.querySelectorAll('.tag-group-title')) {
      expect(title.tagName).toBe('H3');
    }
  });

  it('sorts each group by competency, then by name', () => {
    render(<Tools tools={mockTools} categories={mockCategories} />);

    const languages = document.querySelector('.tag-group');
    const names = [...(languages?.querySelectorAll('.tool-tag') ?? [])].map(
      (el) => el.textContent,
    );
    expect(names).toEqual(['Python', 'TypeScript', 'JavaScript']);
  });

  it('titles the section and its groups in Spanish', () => {
    render(
      <Tools
        tools={[
          { title: 'Jira', competency: 5, category: ['Project Management'] },
        ]}
        categories={[{ name: 'Project Management', color: '#000000' }]}
        lang="es"
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Herramientas', level: 2 }),
    ).toBeInTheDocument();
    expect(groupTitles()).toEqual(['Gestión de proyectos']);
  });
});
