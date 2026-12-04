import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ExperiencePage from '@/components/Pages/ExperiencePage';
import type { Lang } from '@/lib/i18n';

const LAYOUT: Record<
  Lang,
  {
    title: string;
    record: string;
    aside: string[];
    menu: string;
    end: string[];
  }
> = {
  en: {
    title: 'Experience',
    record: 'Resume',
    aside: ['Skills', 'Tools', 'Education', 'University Courses'],
    menu: 'On this page',
    end: ['cameras.', '31 people.', '(under NDA).'],
  },
  es: {
    title: 'Experiencia',
    record: 'Trayectoria',
    aside: [
      'Habilidades',
      'Herramientas',
      'Formación',
      'Asignaturas impartidas',
    ],
    menu: 'En esta página',
    end: ['cámaras.', '31 personas.', '(bajo NDA).'],
  },
};

const titles = (root: Element) =>
  [...root.querySelectorAll('h2')].map((heading) => heading.textContent);

describe.each(['en', 'es'] as const)('the Experience page in %s', (lang) => {
  const { title, record, aside, menu, end } = LAYOUT[lang];

  it('tells the summary in three paragraphs', () => {
    const { container } = render(<ExperiencePage lang={lang} />);

    const paragraphs = [
      ...container.querySelectorAll('.experience-summary p'),
    ].map((p) => p.textContent ?? '');
    expect(paragraphs).toHaveLength(3);
    paragraphs.forEach((paragraph, i) => {
      expect(paragraph.endsWith(end[i])).toBe(true);
    });
  });

  it('sets the résumé apart and stacks the other sections beside it', () => {
    const { container } = render(<ExperiencePage lang={lang} />);

    const recordColumn = container.querySelector('.experience-record');
    const asideColumn = container.querySelector('.experience-aside');
    expect(titles(recordColumn as Element)).toEqual([record]);
    expect(titles(asideColumn as Element)).toEqual(aside);
  });

  it('lists the sections in the menu in the order the page shows them', () => {
    render(<ExperiencePage lang={lang} />);

    const links = within(
      screen.getByRole('navigation', { name: menu }),
    ).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#resume',
      '#skills',
      '#tools',
      '#education',
      '#courses',
    ]);
  });

  it('names the page by its own title in the structured data', () => {
    const { container } = render(<ExperiencePage lang={lang} />);

    const json = container.querySelector(
      'script[type="application/ld+json"]',
    )?.textContent;
    const graph = JSON.parse(json ?? '{}')['@graph'] as {
      '@type': string;
      name?: string;
      itemListElement?: { name: string }[];
    }[];
    const page = graph.find((node) => node['@type'] === 'ProfilePage');
    const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
    expect(page?.name).toBe(title);
    expect(crumbs?.itemListElement?.at(-1)?.name).toBe(title);
  });
});
