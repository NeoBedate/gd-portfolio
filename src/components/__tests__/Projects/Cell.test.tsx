import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ProjectDetails } from '@/data/projects';

import Cell from '../../Projects/Cell';

describe('Cell', () => {
  const url = 'https://www.coolcompany.com';
  const mockProject: ProjectDetails = {
    id: 'xx_test',
    links: [{ label: 'Website', href: url, kind: 'other' }],
    coverImage: '/images/test.jpg',
    publishingDate: '2026',
    name: 'Test Project',
    overview: 'Test-Overview',
    position: 'Test Position',
    summary: 'Test summary for a game',
    highlights: ['Test Array of Highlights'],
  };

  it("links the card to the project's first link", () => {
    render(<Cell data={mockProject} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', url);
    expect(link).toHaveClass('project-card-link');
  });

  it('renders no link when the project has none', () => {
    render(<Cell data={{ ...mockProject, links: undefined }} />);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('links to a page on the site instead, when given one', () => {
    render(<Cell data={mockProject} href="/portfolio/test-project/" />);
    const link = screen.getByRole('link');
    // next/link drops the trailing slash in tests; the export adds it back
    // (trailingSlash: true).
    expect(link).toHaveAttribute('href', '/portfolio/test-project');
    expect(link).toHaveClass('project-card-link');
  });

  it('renders the project overview on the card', () => {
    render(<Cell data={mockProject} />);
    expect(screen.getByText(mockProject.overview)).toBeInTheDocument();
  });

  it('renders project date in correct format', () => {
    render(<Cell data={mockProject} />);
    expect(screen.getByText('2026')).toBeInTheDocument();
  });

  it('shows the years worked when the project was never released', () => {
    const { container } = render(
      <Cell
        data={{
          ...mockProject,
          dimensions: '3D',
          genre: 'Action RPG',
          publishingDate: '',
          startDate: '2012-09-14',
          endDate: '2014-07-18',
        }}
      />,
    );
    const tag = container.querySelector('.project-card-tag');
    expect(tag).toHaveTextContent('3D · Action RPG · 2012–2014');
    expect(tag).not.toHaveTextContent('Invalid');
    const times = container.querySelectorAll('time');
    expect([...times].map((time) => time.getAttribute('datetime'))).toEqual([
      '2012',
      '2014',
    ]);
  });

  it('shows one year when the work started and ended in the same year', () => {
    render(
      <Cell
        data={{
          ...mockProject,
          publishingDate: '',
          startDate: '2019-02-01',
          endDate: '2019-11-30',
        }}
      />,
    );
    expect(screen.getByText('2019')).toBeInTheDocument();
  });

  it('shows no year, and no separator for it, when no date is known', () => {
    const { container } = render(
      <Cell
        data={{
          ...mockProject,
          dimensions: '2D',
          genre: 'Puzzle',
          publishingDate: '',
          startDate: '',
          endDate: '',
        }}
      />,
    );
    const tag = container.querySelector('.project-card-tag');
    expect(tag?.textContent).toBe('2D · Puzzle');
    expect(container.querySelector('time')).toBeNull();
  });

  it('renders project image with alt text', () => {
    render(<Cell data={mockProject} />);
    const image = screen.getByAltText(mockProject.name);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', expect.stringContaining('test.jpg'));
  });
});
