/**
 * The home page in English: the hero, the featured games, the numbers and
 * What I bring. Every number here is backed by the Experience or Portfolio
 * pages; keep them in step. What I'm open to is in `openToWork.ts`, the
 * colleagues' quotes in `../testimonials.ts`. The Spanish version is
 * `../es/home.ts`.
 */

import profile from '@/data/profile.json';

export interface FeaturedGame {
  /**
   * Id in `projects.ts`: the tile takes the name, the role and the key art
   * (`cardImage`, shared with the Portfolio cards) from there.
   */
  projectId: string;
  /** Who owns the IP. */
  ip: string;
  publisher: string;
  /** One to three short facts, the first one the strongest. */
  facts: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Strength {
  title: string;
  body: string;
}

/**
 * What search engines and link previews show for the home page. Pages
 * without a description of their own use it too.
 */
export const description = `${profile.role_01}, ${profile.role_02} and ${profile.role_03}. ${profile.professionalYears} years in games and 3 console games for DreamWorks and Nickelodeon IPs, including TMNT: Mutants Unleashed.`;

/** The buttons and headings on the page. */
export const labels = {
  hero: {
    openToWork: 'Open to work',
    currently: 'Currently',
    seeWork: 'See my work',
    pauseVideo: 'Pause the background video',
    playVideo: 'Play the background video',
  },
  headings: {
    selectedWork: 'Selected work',
    allProjects: 'All projects',
    byTheNumbers: 'By the numbers',
    whatIBring: 'What I bring',
    testimonials: 'What colleagues say',
    openToWork: 'Open to work',
    getInTouch: 'Get in touch',
  },
  /** Around each quote. The quotes themselves are in `../testimonials.ts`. */
  testimonial: {
    /** "Level Designer at AHEARTFULOFGAMES" */
    at: 'at',
    readFull: 'Read the full recommendation on LinkedIn',
  },
};

export type HomeLabels = typeof labels;

/**
 * The muted loop behind the hero: 13 s, two shots from each of the three
 * games, cut from clips the case-study pages already show. Under 2 MB, and
 * it starts and ends on the same shot so the loop has no visible cut.
 */
export const heroSizzle = {
  src: '/images/home/sizzle.mp4',
  poster: '/images/home/sizzle-poster.webp',
};

/** The hero's pitch, split around the cited game title. */
export interface HeroTagline {
  before: string;
  cite: string;
  after: string;
}

export interface CurrentItem {
  text: string;
  /** Optional link, e.g. to a devlog or case study once one exists. */
  href?: string;
}

export const heroTagline: HeroTagline = {
  before: `I design action spaces for console games: traversal, combat arenas and cameras. ${profile.professionalYears} years in the industry, 3 console games shipped for DreamWorks and Nickelodeon IPs (published by Outright Games), and I led the level design team that delivered 40 levels for `,
  cite: 'TMNT: Mutants Unleashed',
  after: '.',
};

export const featuredGames: FeaturedGame[] = [
  {
    projectId: '12_tmnt',
    ip: 'Nickelodeon',
    publisher: 'Outright Games',
    facts: ['Led a team of 4 level designers', '40 levels'],
  },
  {
    projectId: '11_dragons',
    ip: 'DreamWorks',
    publisher: 'Outright Games',
    facts: ['60% of the levels', 'Modular level kit', '20+ languages'],
  },
  {
    projectId: '10_spirit',
    ip: 'DreamWorks',
    publisher: 'Outright Games',
    facts: ['5 km² open world', 'Shipped through COVID with a junior team'],
  },
];

export const stats: Stat[] = [
  { value: '40', label: 'levels on TMNT, with a team of 4' },
  { value: '3', label: 'console games shipped' },
  { value: '5 km²', label: 'open world on Spirit' },
  { value: '20+', label: 'languages localized on Dragons' },
  { value: '6 → 31', label: 'people: how my last studio grew' },
  { value: '300+', label: 'university students taught' },
];

export const philosophy =
  "Readability first: when players can read a space at a glance, they're free to enjoy the challenge.";

export const strengths: Strength[] = [
  {
    title: 'Level Design',
    body: 'Action spaces for 3D console games: traversal, combat arenas and hand-placed cameras. Modular kits and blockout rules that keep a team fast and consistent.',
  },
  {
    title: 'Production',
    body: 'Jira pipelines that tie level creation, QA and the schedule together. Day-to-day work with external clients and outsourcers, and localization into 20+ languages.',
  },
  {
    title: 'Leadership',
    body: "Led a team of 4 level designers on TMNT and mentored juniors through Spirit and Dragons. I've also taught game design at university to 300+ students.",
  },
];

export const currently: CurrentItem[] = [
  { text: 'Consulting on an unannounced 3D action game (under NDA)' },
];
