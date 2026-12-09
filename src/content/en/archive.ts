/**
 * The Archive page in English. Its games are in `projects.ts`. The
 * Spanish version is `../es/archive.ts`.
 */

import { AUTHOR_NAME } from '@/lib/utils';

export const archive = {
  title: 'Archive',
  /** What search engines and link previews show under the title. */
  description: `Early professional and amateur projects from ${AUTHOR_NAME} (2017 and earlier).`,
  /** The page's intro, one paragraph each, in the tone of Portfolio's. */
  intro: [
    'Training courses, fantasy football and a kingdom without a crown: the projects that came before the console games.',
    "Here you'll find my first steps as a professional, from churning out puzzle levels to designing serious games, along with the indie (failed) games we tried to make at Pelta Games to learn the craft. In short, where it all began.",
  ],
  otherProjects: 'Other Projects',
  learningProjects: 'Learning Projects',
};

export type ArchiveText = typeof archive;
