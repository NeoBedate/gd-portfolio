import type { Lang } from '@/lib/i18n';

/**
 * Words from a colleague, quoted as written. Excerpts mark cut text with
 * "[…]"; never paraphrase, translate or add to them. Every page shows them
 * in the language they were written in (`lang`).
 */
export interface Testimonial {
  text: string;
  author: string;
  role: string;
  company: string;
  /** The language the words were written in. */
  lang: Lang;
  /** Where the full text can be read. */
  source: string;
}

/** The LinkedIn recommendations on my profile. */
const LINKEDIN_RECOMMENDATIONS =
  'https://www.linkedin.com/in/santiagorbedate/details/recommendations/';

const ricardo = {
  author: 'Ricardo Caballero',
  role: 'Level Designer',
  company: 'AHEARTFULOFGAMES',
  lang: 'en',
  source: LINKEDIN_RECOMMENDATIONS,
} as const;

/** Shown on the home page. */
export const homeTestimonials: Testimonial[] = [
  {
    ...ricardo,
    text: 'Few designers know how to take an early game concept and turn it into workflows and prototypes as coherent and well-defined as Santiago does. […] He stands out as an open and communicative leader, always willing to listen to new ideas from both his own team and other departments, while never losing the firmness needed to stand up for the Level Design vision when it matters.',
  },
];

/** Shown on the TMNT case study, before the results. */
export const tmntTestimonial: Testimonial = {
  ...ricardo,
  text: 'He has proven his experience as a Lead Level Designer on projects like ‘Teenage Mutant Ninja Turtles: Mutants Unleashed’, where he not only established the processes that streamlined level production to meet delivery dates without delay, but also facilitated cross-departmental coordination so Narrative could integrate cinematics and Art could dress the levels. Thanks to his organization, the Level Design department was one of the most agile in the studio and met 100% of its deadlines.',
};
