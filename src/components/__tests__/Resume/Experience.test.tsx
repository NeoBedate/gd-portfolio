import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { companies } from '@/content/en/experience';
import work from '@/data/experience/work';
import profile from '@/data/profile.json';

import Resume from '../../Experience/Resume';

// Resume looks companies and projects up by id in the real data files, so
// these tests render the real work history rather than mocks.
describe('Resume', () => {
  it('renders the section with its title', () => {
    render(<Resume data={work} />);

    expect(
      screen.getByRole('heading', { name: /resume/i, level: 2 }),
    ).toBeInTheDocument();
  });

  it('renders one entry per company', () => {
    render(<Resume data={work} />);

    expect(document.querySelectorAll('.resume-job')).toHaveLength(work.length);
  });

  it('renders every company in the work history', () => {
    render(<Resume data={work} />);

    // Not every company has a url, so match the name text rather than a
    // link, without the arrow that marks an external one.
    const names = [...document.querySelectorAll('.resume-company')].map((el) =>
      el.textContent?.replace('↗', '').trim(),
    );
    for (const job of work) {
      const company = companies.find((c) => c.id === job.companyId);
      expect(names).toContain(company?.name);
    }
  });

  it('heads each company, and announces no date as a heading', () => {
    render(<Resume data={work} />);

    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings).toHaveLength(work.length);
    expect(
      [...document.querySelectorAll('.resume-dates')].every(
        (el) => el.tagName === 'P',
      ),
    ).toBe(true);
  });

  it('links to the MobyGames credits profile in a new tab', () => {
    render(<Resume data={work} />);

    const link = screen.getByRole('link', { name: /credits on mobygames/i });
    expect(link).toHaveAttribute('href', profile.creditsUrl);
    expect(link.getAttribute('href')).toMatch(
      /^https:\/\/www\.mobygames\.com\/person\/\d+\//,
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('sets the credits link inside the title row, as a button', () => {
    render(<Resume data={work} />);

    const link = screen.getByRole('link', { name: /credits on mobygames/i });
    expect(link.closest('.resume-heading')).not.toBeNull();
    expect(link).toHaveClass('nav-cv');
  });

  it('handles empty jobs array', () => {
    render(<Resume data={[]} />);

    expect(
      screen.getByRole('heading', { name: /resume/i }),
    ).toBeInTheDocument();
    expect(document.querySelectorAll('.resume-job')).toHaveLength(0);
  });
});
