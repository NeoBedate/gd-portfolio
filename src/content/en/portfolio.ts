/**
 * The Portfolio page in English, and the headings and buttons every case
 * study shares. The games themselves are in `projects.ts`. The Spanish
 * version is `../es/portfolio.ts`.
 */

export const portfolio = {
  title: 'Portfolio',
  /**
   * What search engines and link previews show under the title, so it
   * names the games.
   */
  description:
    "Level design and production on 3 console games: TMNT: Mutants Unleashed, DreamWorks Dragons: Legends of the Nine Realms and DreamWorks Spirit: Lucky's Big Adventure.",
  /** The page's intro, one paragraph each: a light note of what's ahead. */
  intro: [
    'Ninja turtles, dragons and an adventurous horse: three console games and their case studies.',
    "Between them you'll find blockouts, level maps, production pipelines and various elements of level design. In short, an honest look at my roles in professional productions and what I learnt from my mistakes as I grew in the craft.",
  ],
  selectedProjects: 'Selected Projects',
  /** The button to the Archive at the foot of the page, and its tooltip. */
  archiveLink: 'See the Archive',
  archiveNote: 'Previous professional projects and indie development',

  // The case studies, from here down.
  responsibilities: 'Responsibilities',
  released: 'Released',
  facts: 'Project facts',
  studio: 'Studio',
  publisher: 'Publisher',
  genre: 'Genre',
  platforms: 'Platforms',
  releaseDate: 'Released',
  inProgress: 'In progress',
  engine: 'Engine',
  techStack: 'Tech stack',
  /** The store page's fact, e.g. Steam. */
  store: 'Store',
  team: 'Team',
  onProject: 'On the project',
  myRole: 'My role',
  owned: 'What I owned',
  links: 'Links',
  context: 'Context and constraints',
  problems: 'Problems, decisions, outcomes',
  problem: 'Problem',
  decision: 'Decision',
  outcome: 'Outcome',
  results: 'Results',
  lessons: "What I'd do differently",
  compare: 'Compare',
  mapKey: 'Map key',
  intensity: 'Intensity',
  metricGaps: 'Gaps',
  metricHeights: 'Heights',
  enlarge: '(enlarge)',
  lightbox: 'Enlarged media',
  closeLightbox: 'Close',
  previousItem: 'Previous image',
  nextItem: 'Next image',
  allProjects: 'All projects',
  otherProjects: 'Other projects',
  nextProject: 'Next project',
  screenshots: 'Screenshots',
  previousScreenshot: 'Previous screenshot',
  nextScreenshot: 'Next screenshot',
  playTrailer: 'Play the trailer',
  trailer: 'Trailer',
  previousMedia: 'Previous images',
  nextMedia: 'Next images',
  pauseClips: 'Pause the clips',
  playClips: 'Play the clips',
  videoCredit: 'Official video. All rights belong to their owners.',
  walkthrough: 'Narrated walkthrough',
  walkthroughVersions: 'Version',
  walkthroughVersion: { full: 'Full', short: 'Short' },
  playWalkthrough: 'Play the walkthrough',
  walkthroughNote: 'Narrated by me, in English.',
  watchOnYouTube: 'Watch on YouTube',
};

export type PortfolioText = typeof portfolio;
