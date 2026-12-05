/**
 * The Contact page in English. What I'm open to is in `openToWork.ts`,
 * and the links (email, LinkedIn, GitHub) in `src/data/contact.ts`. The
 * Spanish version is `../es/contact.ts`.
 */

import profile from '@/data/profile.json';

export const contact = {
  title: 'Get in Touch',
  /** What search engines and link previews show under the title. */
  description: `Contact ${profile.name} via email at ${profile.email}.`,
  responseTime: 'Usually respond within 24 hours',
  findMeOn: 'Or find me on',
  openToWork: 'Open to work',
};

export type ContactText = typeof contact;
