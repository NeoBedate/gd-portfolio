/**
 * The Contact page in English: two doors, one for a full-time role and one
 * for a freelance project. The full-time details are in `openToWork.ts`,
 * what I'm working on now in `home.ts` (`currently`), and the links
 * (email, LinkedIn) in `src/data/`. The Spanish version is
 * `../es/contact.ts`.
 */

import profile from '@/data/profile.json';

export interface Service {
  label: string;
  value: string;
}

/** What I can take on as a freelancer. */
const services: Service[] = [
  {
    label: 'Level design',
    value: 'Blockouts, traversal, combat arenas and cameras',
  },
  {
    label: 'Foundations',
    value: 'Traversal metrics, level flowcharts and blockout rules',
  },
  {
    label: 'Production',
    value: 'Jira pipelines, outsourcing and localization',
  },
];

export const contact = {
  title: "Let's work together",
  /** What search engines and link previews show under the title. */
  description: `Contact ${profile.name} via email at ${profile.email}.`,
  intro:
    "I'm open to joining a studio full-time or helping on a project as a freelancer. Tell me what you have in mind and we'll take it from there.",
  fullTime: {
    label: 'Full-time',
    title: 'Join your team',
    button: 'Email me about a role',
    /** The subject of the email the button starts. */
    subject: 'Full-time role',
  },
  freelance: {
    label: 'Freelance',
    title: 'Help on your project',
    services,
    /** Before what I'm working on now. */
    rightNow: 'Right now',
    available: { label: 'Available', value: 'From the end of January 2027' },
    button: 'Email me about a project',
    subject: 'Freelance project',
  },
  /** The line under the doors: "Or write to me at … or find me on LinkedIn." */
  direct: {
    writeTo: 'Or write to me at',
    findMeOn: 'or find me on',
    responseTime: 'I usually respond within 24 hours.',
  },
};

export type ContactText = typeof contact;
