import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import AboutPage from '@/components/Pages/AboutPage';
import type { Lang } from '@/lib/i18n';

const LAYOUT: Record<Lang, { log: string; aside: string[]; menu: string }> = {
  en: {
    log: 'Historical shenanigans',
    aside: [
      'Non-gaming stuff',
      'Life inspirations',
      'I get around',
      'Websites from People I Admire',
    ],
    menu: 'On this page',
  },
  es: {
    log: 'Mis batallitas',
    aside: [
      'Más allá de los videojuegos',
      'Lo que me inspira',
      'Por el mundo',
      'Webs de gente que admiro',
    ],
    menu: 'En esta página',
  },
};

const titles = (root: Element) =>
  [...root.querySelectorAll('h2')].map((heading) => heading.textContent);

describe.each(['en', 'es'] as const)('the About page in %s', (lang) => {
  const { log, aside, menu } = LAYOUT[lang];

  it('sets the log apart and stacks the other sections beside it', () => {
    const { container } = render(<AboutPage lang={lang} />);

    const logColumn = container.querySelector('.about-log');
    const asideColumn = container.querySelector('.about-aside');
    expect(logColumn).not.toBeNull();
    expect(asideColumn).not.toBeNull();
    // The heading-link "#" is hidden from the accessible name but not
    // from textContent.
    expect(titles(logColumn as Element)).toEqual([`${log}#`]);
    expect(titles(asideColumn as Element)).toEqual(
      aside.map((title) => `${title}#`),
    );
  });

  it('lists the sections in the menu in the order the page shows them', () => {
    render(<AboutPage lang={lang} />);

    const links = within(
      screen.getByRole('navigation', { name: menu }),
    ).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual([log, ...aside]);
  });

  it('shows each admired website its full address, on hover and to screen readers', () => {
    const { container } = render(<AboutPage lang={lang} />);

    const sites = {
      'Damjan Jovanovic': 'https://worldmakingproject.substack.com',
      'Prof. Ethan Mollick': 'https://www.oneusefulthing.org',
    };
    for (const [name, href] of Object.entries(sites)) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAccessibleDescription(href);
    }
    const section = container.querySelector('.about-section--links');
    expect(
      within(section as HTMLElement).getAllByRole('tooltip', { hidden: true }),
    ).toHaveLength(2);
  });

  it('leaves no empty paragraph on the page', () => {
    const { container } = render(<AboutPage lang={lang} />);

    for (const paragraph of container.querySelectorAll('.about-page p')) {
      expect(paragraph.textContent?.trim()).not.toBe('');
    }
  });
});
