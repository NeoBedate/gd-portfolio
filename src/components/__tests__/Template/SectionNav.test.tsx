import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import AboutPage from '@/components/Pages/AboutPage';
import ExperiencePage from '@/components/Pages/ExperiencePage';
import SectionNav from '@/components/Template/SectionNav';
import type { Lang } from '@/lib/i18n';

const ENTRIES = [
  { id: 'one', label: 'One' },
  { id: 'two', label: 'Two' },
  { id: 'three', label: 'Three' },
];

describe('SectionNav', () => {
  it('is named, so it is told apart from the site navigation', () => {
    render(<SectionNav entries={ENTRIES} label="On this page" />);

    expect(
      screen.getByRole('navigation', { name: 'On this page' }),
    ).toBeInTheDocument();
  });

  it('links each entry to its section, in order', () => {
    render(<SectionNav entries={ENTRIES} label="On this page" />);

    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual([
      'One',
      'Two',
      'Three',
    ]);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#one',
      '#two',
      '#three',
    ]);
  });

  it('lights no section before the menu sticks', () => {
    render(<SectionNav entries={ENTRIES} label="On this page" />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });

  it('lights a section picked from the menu, until the reader scrolls by hand', async () => {
    render(<SectionNav entries={ENTRIES} label="On this page" />);

    const two = screen.getByRole('link', { name: 'Two' });
    fireEvent.click(two);
    expect(two).toHaveAttribute('aria-current', 'location');

    // jsdom lays nothing out, so once let go the menu reads as not stuck
    // and nothing is lit.
    fireEvent.wheel(window);
    await waitFor(() => expect(two).not.toHaveAttribute('aria-current'));
  });

  it('shows no arrows while the row fits', () => {
    const { container } = render(
      <SectionNav entries={ENTRIES} label="On this page" />,
    );

    const arrows = container.querySelectorAll('.section-nav-arrow');
    expect(arrows).toHaveLength(2);
    for (const arrow of arrows) expect(arrow).toHaveAttribute('hidden');
  });

  it('publishes its height for the headings to land below it, and clears it on leaving', () => {
    const root = document.documentElement;
    const { unmount } = render(
      <SectionNav entries={ENTRIES} label="On this page" />,
    );

    // jsdom lays nothing out, so the height reads 0.
    expect(root.style.getPropertyValue('--section-nav-height')).toBe('0px');

    unmount();
    expect(root.style.getPropertyValue('--section-nav-height')).toBe('');
  });
});

/** Every switch of a page's menu leads to one, and only one, element. */
function expectMenuTargetsOnce(container: HTMLElement, name: string) {
  const menu = screen.getByRole('navigation', { name });
  const links = within(menu).getAllByRole('link');
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    const id = link.getAttribute('href')?.slice(1) ?? '';
    expect(container.querySelectorAll(`[id="${id}"]`), id).toHaveLength(1);
  }
}

describe.each<[Lang, string]>([
  ['en', 'On this page'],
  ['es', 'En esta página'],
])('the section menus in %s', (lang, name) => {
  it('lead the Experience menu to sections that exist once', () => {
    const { container } = render(<ExperiencePage lang={lang} />);
    expectMenuTargetsOnce(container, name);
  });

  it('lead the About menu to sections that exist once', () => {
    const { container } = render(<AboutPage lang={lang} />);
    expectMenuTargetsOnce(container, name);
  });
});
