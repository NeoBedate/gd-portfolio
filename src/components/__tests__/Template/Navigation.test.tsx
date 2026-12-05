import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { cvDownloadsFor } from '@/content/cv';

import Navigation from '../../Template/Navigation';

// Mock usePathname to control active state
const mockPathname = vi.fn();
vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
}));

/** The bar's links, in order (the phone menu's copy is hidden while shut). */
function barLinks(): string[] {
  const nav = screen.getByRole('navigation', { name: /Primary|Principal/ });
  return within(nav)
    .getAllByRole('link')
    .map((link) => link.textContent ?? '');
}

describe('Navigation', () => {
  beforeEach(() => {
    mockPathname.mockReturnValue('/');
  });

  it('makes SRB the home link, ready to unfold into the full name', () => {
    render(<Navigation />);

    const home = screen.getByRole('link', {
      name: 'Santiago Rodríguez Bedate — home',
    });
    expect(home).toHaveAttribute('href', '/');
    // Each initial is followed by the rest of its word, folded away at rest.
    const words = home.querySelectorAll('.home-plate-word');
    expect([...words].map((word) => word.firstChild?.textContent)).toEqual([
      'S',
      'R',
      'B',
    ]);
    expect(home).toHaveTextContent('Lead Level Designer');
    expect(screen.getByText('Home page')).toHaveClass('home-plate-tooltip');
  });

  it('links the sections work first: Experience, Portfolio, Contact, About, Archive', () => {
    render(<Navigation />);

    expect(barLinks()).toEqual([
      'Experience',
      'Portfolio',
      'Contact',
      'About',
      'Archive',
    ]);
  });

  it('adds the devlog after Contact once it has an update, in English on Spanish pages', () => {
    mockPathname.mockReturnValue('/es/');
    render(<Navigation withDevlog />);

    expect(barLinks()).toEqual([
      'Experiencia',
      'Portfolio',
      'Contacto',
      'Devlog',
      'Sobre mí',
      'Archivo',
    ]);
    const devlog = screen.getByRole('link', { name: 'Devlog' });
    expect(devlog.getAttribute('href')).toMatch(/^\/devlog\/?$/);
    expect(devlog).toHaveAttribute('hreflang', 'en');
  });

  it('marks home route as active when on homepage', () => {
    mockPathname.mockReturnValue('/');
    render(<Navigation />);

    // About link should not be active
    const aboutLink = screen.getByRole('link', { name: /about/i });
    expect(aboutLink).not.toHaveClass('active');
  });

  it('marks about route as active when on about page', () => {
    mockPathname.mockReturnValue('/about');
    render(<Navigation />);

    const aboutLink = screen.getByRole('link', { name: /about/i });
    expect(aboutLink).toHaveClass('active');
    expect(aboutLink).toHaveAttribute('aria-current', 'page');
  });

  it('marks nested routes as active', () => {
    mockPathname.mockReturnValue('/experience/skills');
    render(<Navigation />);

    const experienceLink = screen.getByRole('link', { name: /experience/i });
    expect(experienceLink).toHaveClass('active');
  });

  it('renders the actions: CV, language and theme', () => {
    render(<Navigation />);

    const navActions = document.querySelector('.nav-actions');
    expect(navActions).toBeInTheDocument();
    expect(navActions?.querySelector('.lang-switch')).toBeInTheDocument();
  });

  it('offers the CV on every page, with a tooltip saying where to change its language', () => {
    render(<Navigation />);

    const cv = screen.getByRole('link', {
      name: 'Download CV (PDF, in English)',
    });
    expect(cv).toHaveAttribute('href', cvDownloadsFor('en')[0].href);
    expect(cv).toHaveAttribute('download');
    expect(cv).toHaveAccessibleDescription(
      'The CV is in English. To get it in Spanish, change the language in the menu',
    );
    const tooltip = screen.getByRole('tooltip', { hidden: true });
    // The chevron points at the language switch beside the button.
    expect(tooltip.querySelector('svg.cv-chevron')).toBeInTheDocument();
  });

  it('on a Spanish page, offers the Spanish CV and Spanish links', () => {
    mockPathname.mockReturnValue('/es/about/');
    render(<Navigation />);

    const cv = screen.getByRole('link', {
      name: 'Descargar CV (PDF, en español)',
    });
    expect(cv).toHaveAttribute('href', cvDownloadsFor('es')[0].href);
    expect(cv).toHaveAccessibleDescription(/cambia el idioma en el menú/);

    const about = screen.getByRole('link', { name: 'Sobre mí' });
    expect(about).toHaveAttribute('href', '/es/about');
    expect(about).toHaveAttribute('aria-current', 'page');
    // next/link drops the trailing slash in tests; the build adds it back.
    expect(
      screen.getByRole('link', { name: /inicio/ }).getAttribute('href'),
    ).toMatch(/^\/es\/?$/);
    expect(screen.getByText('Página de inicio')).toBeInTheDocument();
  });

  it('switches language with one switch, to the same page', () => {
    mockPathname.mockReturnValue('/experience/');
    render(<Navigation />);

    const toSpanish = screen.getByRole('link', {
      name: 'ES: Leer esta web en español',
    });
    expect(toSpanish.getAttribute('href')).toMatch(/^\/es\/experience\/?$/);
    expect(toSpanish).toHaveAttribute('hreflang', 'es');
    expect(toSpanish).toHaveAttribute('lang', 'es');
    // The lit block sits on the page's own language.
    expect(toSpanish).toHaveClass('lang-switch--en');
    expect(within(toSpanish).getByText('EN')).toHaveClass(
      'lang-switch-key--current',
    );
  });

  it('switches back to English from a Spanish page', () => {
    mockPathname.mockReturnValue('/es/portfolio/');
    render(<Navigation />);

    const toEnglish = screen.getByRole('link', {
      name: 'EN: Read this site in English',
    });
    expect(toEnglish.getAttribute('href')).toMatch(/^\/portfolio\/?$/);
    expect(toEnglish).toHaveClass('lang-switch--es');
  });
});
