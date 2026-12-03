import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { navRoutes } from '@/data/routes';

import SiteMenu from '../../Template/SiteMenu';

const mockPathname = vi.fn();
vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
}));

function srb() {
  return screen.getByRole('button', { name: /^SRB, / });
}

function openMenu() {
  fireEvent.click(srb());
  return document.getElementById('site-menu') as HTMLElement;
}

describe('SiteMenu', () => {
  beforeEach(() => {
    mockPathname.mockReturnValue('/portfolio/');
    document.body.removeAttribute('style');
  });

  it('is SRB, a button that names the menu it opens', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    const button = srb();
    expect(button).toHaveAccessibleName('SRB, navigation menu');
    expect(button).toHaveTextContent('SRB');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'site-menu');
    // The chevron hints that it opens something.
    expect(button.querySelector('svg.site-menu-chevron')).toBeInTheDocument();
  });

  it('keeps the menu hidden until SRB opens it', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    const panel = document.getElementById('site-menu');
    expect(panel).toHaveAttribute('aria-hidden', 'true');
    expect(
      screen.queryByRole('link', { name: 'Santiago Rodríguez Bedate' }),
    ).toBeNull();
  });

  it('holds the name, the work, the rest, the CV, language and theme', () => {
    render(<SiteMenu links={navRoutes(true)} />);

    const panel = openMenu();
    expect(srb()).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toHaveAttribute('aria-hidden', 'false');

    const home = within(panel).getByRole('link', {
      name: 'Santiago Rodríguez Bedate',
    });
    expect(home).toHaveAttribute('href', '/');

    const [work, more] = within(panel).getAllByRole('list');
    expect(
      within(work)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Experience', 'Portfolio', 'Contact']);
    expect(
      within(more)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Devlog', 'About', 'Archive']);

    const current = within(work).getByRole('link', { name: 'Portfolio' });
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveClass('active');

    const cv = within(panel).getByRole('link', {
      name: 'Download CV (PDF, in English)',
    });
    expect(cv).toHaveAccessibleDescription(
      'In English. Change the language below',
    );
    expect(within(panel).getByText('Language')).toBeInTheDocument();
    expect(
      within(panel).getByRole('link', {
        name: 'ES: Leer esta web en español',
      }),
    ).toBeInTheDocument();
    expect(within(panel).getByText('Theme')).toBeInTheDocument();
  });

  it('is in Spanish on Spanish pages, with the devlog still in English', () => {
    mockPathname.mockReturnValue('/es/about/');
    render(<SiteMenu links={navRoutes(true)} />);

    const panel = openMenu();
    expect(srb()).toHaveAccessibleName('SRB, menú de navegación');
    expect(
      within(panel).getByRole('link', { name: 'Santiago Rodríguez Bedate' }),
    ).toHaveAttribute('href', '/es');
    expect(
      within(panel).getByRole('link', { name: 'Sobre mí' }),
    ).toHaveAttribute('aria-current', 'page');
    const devlog = within(panel).getByRole('link', { name: 'Devlog' });
    expect(devlog.getAttribute('href')).toMatch(/^\/devlog\/?$/);
    expect(devlog).toHaveAttribute('hreflang', 'en');
    expect(
      within(panel).getByText('En español. Cambia el idioma abajo'),
    ).toBeInTheDocument();
    expect(within(panel).getByText('Idioma')).toBeInTheDocument();
    expect(within(panel).getByText('Tema')).toBeInTheDocument();
  });

  it('closes on a second tap of SRB', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    openMenu();
    fireEvent.click(srb());
    expect(srb()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes on Esc and gives focus back to SRB', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    const panel = openMenu();
    within(panel).getByRole('link', { name: 'Contact' }).focus();
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(srb()).toHaveAttribute('aria-expanded', 'false');
    expect(srb()).toHaveFocus();
  });

  it('closes on a tap on the shaded page', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    openMenu();
    fireEvent.click(document.querySelector('.site-menu-veil') as Element);
    expect(srb()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when a link is followed', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    const panel = openMenu();
    fireEvent.click(within(panel).getByRole('link', { name: 'About' }));
    expect(srb()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when the page changes, the language switch included', () => {
    const { rerender } = render(<SiteMenu links={navRoutes(false)} />);

    openMenu();
    mockPathname.mockReturnValue('/es/portfolio/');
    rerender(<SiteMenu links={navRoutes(false)} />);
    expect(srb()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when focus tabs out of it', () => {
    render(
      <>
        <SiteMenu links={navRoutes(false)} />
        <button type="button">On the page</button>
      </>,
    );

    const panel = openMenu();
    const last = within(panel).getByRole('link', { name: 'Archive' });
    fireEvent.focusOut(last, {
      relatedTarget: screen.getByRole('button', { name: 'On the page' }),
    });
    expect(srb()).toHaveAttribute('aria-expanded', 'false');
  });

  it('stays open while focus moves inside it', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    const panel = openMenu();
    fireEvent.focusOut(within(panel).getByRole('link', { name: 'About' }), {
      relatedTarget: within(panel).getByRole('link', { name: 'Archive' }),
    });
    expect(srb()).toHaveAttribute('aria-expanded', 'true');
  });

  it('holds the page still behind the open menu', () => {
    render(<SiteMenu links={navRoutes(false)} />);

    openMenu();
    expect(document.body.style.position).toBe('fixed');
    fireEvent.click(srb());
    expect(document.body.style.position).toBe('');
  });
});
