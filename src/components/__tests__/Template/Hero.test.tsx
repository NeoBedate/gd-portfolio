import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { cvDownloads, cvDownloadsFor } from '@/content/cv';
import { currently } from '@/content/en/home';
import openToWork from '@/content/en/openToWork';
import * as homeEs from '@/content/es/home';
import openToWorkEs from '@/content/es/openToWork';
import contact from '@/data/contact';
import profile from '@/data/profile.json';
import { AUTHOR_HEADLINE } from '@/lib/utils';

import Hero from '../../Template/Hero';

describe('Hero', () => {
  it('renders the hero section', () => {
    render(<Hero />);

    const heroSection = document.querySelector('.hero');
    expect(heroSection).toBeInTheDocument();
  });

  it('puts the name and the headline in the heading', () => {
    render(<Hero />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(profile.name);
    expect(heading).toHaveTextContent(AUTHOR_HEADLINE);
  });

  it('puts the portrait first, then the name with everything under it', () => {
    render(<Hero />);

    const grid = document.querySelector('.hero-grid') as HTMLElement;
    const [portrait, primary] = grid.children;
    expect(portrait).toHaveClass('hero-portrait');
    expect(primary).toHaveClass('hero-primary');
    // The name, the intro, Open to work and the buttons share one column.
    expect([...primary.children].map((child) => child.className)).toEqual([
      'hero-title',
      'hero-tagline',
      'hero-status',
      'hero-cta',
    ]);
  });

  it('leads the headline with the target role', () => {
    expect(AUTHOR_HEADLINE).toBe(
      'Lead Level Designer · Game Designer · Producer',
    );
  });

  it('says what roles I am open to, and from when', () => {
    render(<Hero />);

    expect(screen.getByText('Open to work')).toBeInTheDocument();
    expect(screen.getByText(openToWork.roles)).toBeInTheDocument();
    for (const highlight of openToWork.highlights) {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    }
  });

  it('shows what I am working on now', () => {
    render(<Hero />);

    for (const item of currently) {
      expect(screen.getByText(item.text)).toBeInTheDocument();
    }
  });

  it('leads with the portfolio, then LinkedIn, then the CV', () => {
    render(<Hero />);

    const links = document.querySelectorAll('.hero-cta a');
    expect(links).toHaveLength(3);

    const [portfolio, linkedIn, cv] = links;
    expect(portfolio).toHaveAttribute('href', '/portfolio');
    expect(portfolio).toHaveClass('button-primary');

    const linkedInUrl = contact.find((c) => c.label === 'LinkedIn')?.link;
    expect(linkedIn).toHaveAttribute('href', linkedInUrl);
    expect(linkedIn).toHaveAttribute('target', '_blank');
    expect(linkedIn).toHaveAttribute('rel', 'noopener noreferrer');

    expect(cv).toHaveAttribute('href', cvDownloads[0].href);
    expect(cv).toHaveAttribute('download');
    expect(cv).toHaveTextContent(/download cv/i);
  });

  it('in Spanish, shows the Spanish text and offers the Spanish CV', () => {
    render(<Hero lang="es" />);

    expect(screen.getByText('Disponible')).toBeInTheDocument();
    expect(screen.getByText(openToWorkEs.roles)).toBeInTheDocument();
    for (const item of homeEs.currently) {
      expect(screen.getByText(item.text)).toBeInTheDocument();
    }

    const [portfolio, , cv] = document.querySelectorAll('.hero-cta a');
    expect(portfolio).toHaveAttribute('href', '/es/portfolio');
    expect(cv).toHaveAttribute('href', cvDownloadsFor('es')[0].href);
    expect(cv).toHaveTextContent('Descargar CV (PDF)');
  });

  it('sits on the sizzle loop, hidden from screen readers', () => {
    render(<Hero />);

    const backdrop = document.querySelector('.hero > .hero-sizzle');
    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');
  });
});
