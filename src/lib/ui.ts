/**
 * The interface text of a language (menus, buttons, headings, labels),
 * gathered from the page files in `src/content/en/` and `src/content/es/`.
 * Edit the words there; this file only puts them together.
 *
 * Each Spanish file is typed with its English twin, so TypeScript fails
 * the build if a Spanish file misses a key.
 */

import { about as aboutEn } from '@/content/en/about';
import { archive as archiveEn } from '@/content/en/archive';
import { contact as contactEn } from '@/content/en/contact';
import { experience as experienceEn } from '@/content/en/experience';
import { labels as homeEn } from '@/content/en/home';
import { portfolio as portfolioEn } from '@/content/en/portfolio';
import { site as siteEn } from '@/content/en/site';
import { about as aboutEs } from '@/content/es/about';
import { archive as archiveEs } from '@/content/es/archive';
import { contact as contactEs } from '@/content/es/contact';
import { experience as experienceEs } from '@/content/es/experience';
import { labels as homeEs } from '@/content/es/home';
import { portfolio as portfolioEs } from '@/content/es/portfolio';
import { site as siteEs } from '@/content/es/site';
import type { Lang } from '@/lib/i18n';

const en = {
  ...siteEn,
  hero: homeEn.hero,
  home: homeEn.headings,
  testimonial: homeEn.testimonial,
  about: aboutEn,
  experience: experienceEn,
  portfolio: portfolioEn,
  archive: archiveEn,
  contact: contactEn,
};

export type UiStrings = typeof en;

const es: UiStrings = {
  ...siteEs,
  hero: homeEs.hero,
  home: homeEs.headings,
  testimonial: homeEs.testimonial,
  about: aboutEs,
  experience: experienceEs,
  portfolio: portfolioEs,
  archive: archiveEs,
  contact: contactEs,
};

const ui: Record<Lang, UiStrings> = { en, es };

/** The interface text for a language. */
export function t(lang: Lang): UiStrings {
  return ui[lang];
}
