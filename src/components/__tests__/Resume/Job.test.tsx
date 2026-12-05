import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { CompanyDetails } from '@/content/en/experience';
import type { ProjectDetails } from '@/content/en/projects';

import Job, { shortMonthYear } from '../../Experience/Resume/Job';

const project: ProjectDetails = {
  id: 'xx_test',
  coverImage: '/images/test.jpg',
  name: 'Test Project',
  overview: 'Testview',
  position: 'Test Position',
  highlights: ['Pretty cool, huh', 'Yeah, pretty cool'],
};

const company: CompanyDetails = {
  id: 'xx_acme',
  url: 'https://www.coolcompany.com',
  logo: '/images/test.jpg',
  startDate: '2020-01-15',
  endDate: '2023-06-15',
  name: 'Acme Studio',
  description: 'Acme is such a **cool** company.',
};

function renderJob(
  overrides: {
    company?: Partial<CompanyDetails>;
    project?: Partial<ProjectDetails>;
    lang?: 'en' | 'es';
  } = {},
) {
  return render(
    <Job
      id={{ companyId: company.id, projectIds: [project.id] }}
      companyData={{ ...company, ...overrides.company }}
      projectData={[{ data: { ...project, ...overrides.project } }]}
      lang={overrides.lang}
    />,
  );
}

describe('Job', () => {
  it('renders company name with link', () => {
    renderJob();

    const link = screen.getByRole('link', { name: /acme studio/i });
    expect(link).toHaveAttribute('href', company.url);
  });

  it('renders the position and project name', () => {
    renderJob();

    expect(screen.getByText('Test Position')).toBeInTheDocument();
    expect(screen.getByText('Test Project')).toBeInTheDocument();
  });

  it('gives the dates with short months, so they keep to one line', () => {
    renderJob();

    expect(document.querySelector('.resume-dates')).toHaveTextContent(
      'Jan 2020 – Jun 2023',
    );
  });

  it('gives Spanish dates with capitalised short months, without stops', () => {
    renderJob({ lang: 'es' });

    expect(document.querySelector('.resume-dates')).toHaveTextContent(
      'Ene 2020 – Jun 2023',
    );
    expect(shortMonthYear('2025-09-01', 'es')).toMatch(/^Sept? 2025$/);
    expect(shortMonthYear('2025-12-01', 'es')).toBe('Dic 2025');
  });

  it('shows Present when the company has no end date', () => {
    renderJob({ company: { endDate: '' } });

    expect(screen.getByText(/present/i)).toBeInTheDocument();
  });

  it('shows Present for an ongoing role with no end date', () => {
    renderJob({ company: { endDate: undefined } });

    expect(document.querySelector('.resume-dates')).toHaveTextContent(
      'Jan 2020 – Present',
    );
    expect(screen.getByText('Present')).toHaveClass('resume-present');
  });

  it('renders the company logo', () => {
    const { container } = renderJob();

    const logos = container.querySelectorAll('.resume-rail .resume-logo');
    expect(logos).toHaveLength(1);
    expect(logos[0]).toHaveAttribute('src', company.logo);
  });

  it('adds a logo for light grounds when the company has one', () => {
    const { container } = renderJob({
      company: { logoOnLight: '/images/test-light.webp' },
    });

    expect(container.querySelector('.resume-logo--on-light')).toHaveAttribute(
      'src',
      '/images/test-light.webp',
    );
    expect(container.querySelector('.resume-logo--on-dark')).toHaveAttribute(
      'src',
      company.logo,
    );
  });

  it('links the game to its case study when it has one', () => {
    renderJob({ project: { slug: 'test-project' } });

    // next/link drops the trailing slash under test; the export keeps it.
    expect(
      screen.getByRole('link', { name: /test project/i }).getAttribute('href'),
    ).toMatch(/^\/portfolio\/test-project\/?$/);
  });

  it('links to the Spanish case study from the Spanish page', () => {
    renderJob({ project: { slug: 'test-project' }, lang: 'es' });

    expect(
      screen.getByRole('link', { name: /test project/i }).getAttribute('href'),
    ).toMatch(/^\/es\/portfolio\/test-project\/?$/);
  });

  it('leaves the game unlinked when it has no case study', () => {
    renderJob();

    expect(
      screen.queryByRole('link', { name: /test project/i }),
    ).not.toBeInTheDocument();
  });

  it('renders the company description as markdown', () => {
    renderJob();

    expect(screen.getByText('cool').tagName).toBe('STRONG');
  });

  it('renders project highlights as list items', () => {
    renderJob();

    expect(screen.getByText('Pretty cool, huh')).toBeInTheDocument();
    expect(screen.getByText('Yeah, pretty cool')).toBeInTheDocument();
  });

  it('handles a missing description gracefully', () => {
    renderJob({ company: { description: '' } });

    expect(
      document.querySelector('.resume-description'),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Pretty cool, huh')).toBeInTheDocument();
  });

  it('heads the entry with the company, the role under it', () => {
    renderJob();

    expect(
      screen.getByRole('heading', { level: 3, name: /acme studio/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 4, name: 'Test Position' }),
    ).toBeInTheDocument();
  });
});
