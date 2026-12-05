import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { cvDownloadsFor } from '@/content/cv';
import { AUTHOR_NAME, AUTHOR_ROLE } from '@/lib/utils';

import Footer from '../../Template/Footer';

const devlogEntries = vi.hoisted(() => ({ count: 0 }));
vi.mock('@/lib/devlog', () => ({
  getAllDevlogEntries: () => Array.from({ length: devlogEntries.count }),
}));

function list(name: string) {
  return screen.getByRole('list', { name });
}

function linkTexts(element: HTMLElement) {
  return within(element)
    .getAllByRole('link')
    .map((link) => link.textContent);
}

describe('Footer', () => {
  beforeEach(() => {
    devlogEntries.count = 0;
  });

  it('renders the footer landmark', () => {
    render(<Footer />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('links home from the name, with the portrait beside it', () => {
    render(<Footer />);

    const home = screen.getByRole('link', { name: AUTHOR_NAME });
    expect(home).toHaveAttribute('href', '/');
    // The name is written next to it, so the portrait adds nothing to say.
    expect(home.querySelector('img')).toHaveAttribute('alt', '');
    expect(screen.getByText(AUTHOR_ROLE)).toBeInTheDocument();
  });

  it('displays the current year in copyright', () => {
    render(<Footer />);

    const currentYear = new Date().getFullYear().toString();
    expect(
      screen.getByText(new RegExp(`© ${currentYear}`)),
    ).toBeInTheDocument();
  });

  it('says when the site was last updated', () => {
    render(<Footer />);

    const time = document.querySelector('.footer-updated time');
    expect(screen.getByText(/last updated/i)).toBeInTheDocument();
    expect(time?.getAttribute('datetime')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(time).toHaveTextContent(/^\d{1,2} [A-Z][a-z]+ \d{4}$/);
  });

  it('lists the pages in the header menu’s two blocks', () => {
    render(<Footer />);

    const pages = screen.getByRole('navigation', { name: 'Explore' });
    const [work, more] = within(pages).getAllByRole('list');
    expect(linkTexts(work)).toEqual(['Experience', 'Portfolio', 'Contact']);
    expect(linkTexts(more)).toEqual(['About', 'Archive']);
    expect(
      within(pages).getByRole('link', { name: 'Portfolio' }),
    ).toHaveAttribute('href', '/portfolio');
  });

  it('adds the devlog once it has an update, in English from Spanish pages', () => {
    devlogEntries.count = 1;
    render(<Footer lang="es" />);

    const pages = screen.getByRole('navigation', { name: 'Explorar' });
    const [, more] = within(pages).getAllByRole('list');
    expect(linkTexts(more)).toEqual(['Devlog', 'Sobre mí', 'Archivo']);
    const devlog = within(more).getByRole('link', { name: 'Devlog' });
    expect(devlog.getAttribute('href')).toMatch(/^\/devlog\/?$/);
    expect(devlog).toHaveAttribute('hreflang', 'en');
  });

  it('names LinkedIn, GitHub and Email', () => {
    render(<Footer />);

    const contacts = list('Connect');
    expect(linkTexts(contacts)).toEqual(['LinkedIn', 'GitHub', 'Email']);
    expect(
      within(contacts)
        .getByRole('link', { name: 'Email' })
        .getAttribute('href'),
    ).toMatch(/^mailto:/);
  });

  it('offers both English CVs as download buttons', () => {
    render(<Footer />);

    const cvs = list('CV in English (PDF)');
    for (const cv of cvDownloadsFor('en')) {
      const link = within(cvs).getByRole('link', { name: cv.label });
      expect(link).toHaveAttribute('href', cv.href);
      expect(link).toHaveAttribute('download');
    }
  });

  it('in Spanish, offers the Spanish CVs and links the Spanish pages', () => {
    render(<Footer lang="es" />);

    expect(list('Encuéntrame')).toBeInTheDocument();
    const cvs = list('CV en español (PDF)');
    for (const cv of cvDownloadsFor('es')) {
      expect(within(cvs).getByRole('link', { name: cv.label })).toHaveAttribute(
        'href',
        cv.href,
      );
    }
    expect(screen.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute(
      'href',
      '/es/about',
    );
    expect(screen.getByRole('link', { name: AUTHOR_NAME })).toHaveAttribute(
      'href',
      '/es',
    );
    expect(screen.getByText(/última actualización/i)).toBeInTheDocument();
  });

  it('credits game media to its owners', () => {
    render(<Footer />);

    expect(
      screen.getByText(/belong to their respective owners/i),
    ).toBeInTheDocument();
  });

  it('goes back to the top of the page content', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: 'Back to top' })).toHaveAttribute(
      'href',
      '#main-content',
    );
  });
});
