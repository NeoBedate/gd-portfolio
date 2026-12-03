import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ExperienceNav from '../../Experience/ExperienceNav';

const SECTIONS = ['Skills', 'Resume', 'Education', 'Courses'];

describe('ExperienceNav', () => {
  it('renders navigation element', () => {
    render(<ExperienceNav />);

    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
  });

  it('is named, so it is told apart from the site navigation', () => {
    render(<ExperienceNav />);

    expect(
      screen.getByRole('navigation', { name: 'Experience sections' }),
    ).toBeInTheDocument();
  });

  it('marks the lit link as the current location', () => {
    const section = document.createElement('section');
    section.id = 'skills';
    document.body.appendChild(section);

    render(<ExperienceNav />);

    // jsdom lays nothing out: every offsetTop is 0, so the last section
    // present (skills) counts as reached.
    const link = screen.getByRole('link', { name: 'Skills' });
    expect(link).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('link', { name: 'Resume' })).not.toHaveAttribute(
      'aria-current',
    );
    section.remove();
  });

  it('renders links to all experience sections', () => {
    render(<ExperienceNav />);

    for (const name of SECTIONS) {
      expect(screen.getByRole('link', { name })).toHaveAttribute(
        'href',
        `#${name.toLowerCase()}`,
      );
    }
  });

  it('renders one link per section', () => {
    render(<ExperienceNav />);

    expect(screen.getAllByRole('link')).toHaveLength(SECTIONS.length);
  });

  it('has correct CSS class', () => {
    render(<ExperienceNav />);

    const nav = document.querySelector('.experience-nav');
    expect(nav).toBeInTheDocument();
  });

  it('lights no link before any section has been reached', () => {
    render(<ExperienceNav />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveClass('active');
    }
  });
});
