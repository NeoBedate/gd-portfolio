import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ContactPage from '@/components/Pages/ContactPage';
import profile from '@/data/profile.json';
import type { Lang } from '@/lib/i18n';
import { homeContent, openToWorkFor } from '@/lib/localized';
import { t } from '@/lib/ui';

const LANGS: Lang[] = ['en', 'es'];

describe.each(LANGS)('ContactPage in %s', (lang) => {
  const { fullTime, freelance } = t(lang).contact;
  const door = (name: string) => within(screen.getByRole('region', { name }));

  it('ends with the footer, like every other page', () => {
    render(<ContactPage lang={lang} />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('opens the full-time door with what recruiters ask first', () => {
    render(<ContactPage lang={lang} />);

    const { details } = openToWorkFor(lang);
    const terms = door(fullTime.title).getAllByRole('term');
    const values = door(fullTime.title).getAllByRole('definition');
    expect(terms).toHaveLength(details.length);
    details.forEach((detail, index) => {
      expect(terms[index]).toHaveTextContent(detail.label);
      expect(values[index]).toHaveTextContent(detail.value);
    });
    expect(
      door(fullTime.title).getByRole('link', { name: t(lang).cv.buttonLabel }),
    ).toHaveAttribute('download');
  });

  it('opens the freelance door with what I can take on, and what I do now', () => {
    render(<ContactPage lang={lang} />);

    for (const { value } of freelance.services) {
      expect(door(freelance.title).getByText(value)).toBeInTheDocument();
    }
    expect(
      door(freelance.title).getByText(homeContent(lang).currently[0].text),
    ).toBeInTheDocument();
  });

  it('says when I can start freelance work', () => {
    render(<ContactPage lang={lang} />);

    expect(
      door(freelance.title).getByText(freelance.available.value),
    ).toBeInTheDocument();
  });

  it('starts each email with its own subject', () => {
    render(<ContactPage lang={lang} />);

    for (const { title, button, subject } of [fullTime, freelance]) {
      expect(
        door(title).getByRole('link', { name: new RegExp(button) }),
      ).toHaveAttribute(
        'href',
        `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`,
      );
    }
  });

  it('shows the address in full, for people without a mail app', () => {
    render(<ContactPage lang={lang} />);

    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    );
  });
});

it('covers the details recruiters ask first', () => {
  expect(openToWorkFor('en').details.map((d) => d.label)).toEqual(
    expect.arrayContaining(['Roles', 'Based in', 'Languages', 'Available']),
  );
});
