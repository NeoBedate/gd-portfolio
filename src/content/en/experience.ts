/**
 * The Experience page in English: its headings, the summary, the
 * companies, the skills and the university courses. The Spanish version
 * is `../es/experience.ts`, with the same parts in the same order; it
 * holds only the words, so dates, logos and links are edited here.
 *
 * Job titles and degree names stay in English in both languages. Tools
 * and degrees are in `src/data/experience/`.
 */

import profile from '@/data/profile.json';
import { AUTHOR_NAME } from '@/lib/utils';

export const experience = {
  title: 'Experience',
  /** What search engines and link previews show under the title. */
  description: `${AUTHOR_NAME}'s complete resume. AHEARTFULOFGAMES, CEU San Pablo, U-TAD, Gamelearn, Unusual Wonder.`,
  /**
   * The home hero's pitch, told at more length, in three paragraphs: what
   * I do, where I've done it, and what else. Keep the facts in step with
   * the hero (`home.ts`).
   */
  summary: [
    'I design action spaces for console games: traversal, combat arenas and cameras.',
    `In my ${profile.professionalYears} years in the industry I've shipped 3 console games for DreamWorks and Nickelodeon IPs (published by Outright Games) on PC, PlayStation, Xbox and Nintendo Switch, and I led the level design team that delivered 40 levels for TMNT: Mutants Unleashed. At AHEARTFULOFGAMES I worked a double role in design and production, from Jira pipelines to the day-to-day with external clients, while the studio grew from 6 to 31 people.`,
    "I've also taught game design at university to 300+ students, and these days I consult on game and level design for an unannounced 3D action game (under NDA).",
  ],
  skills: 'Skills',
  tools: 'Tools',
  resume: 'Resume',
  education: 'Education',
  courses: 'Courses',
  coursesTitle: 'University Courses',
  credits: 'Full game credits on MobyGames',
  present: 'Present',
  /** Before each course's code in the university's syllabus. */
  code: 'Code',
};

export type ExperienceText = typeof experience;

export interface CompanyDetails {
  id: string;
  url?: string;
  logo: string;
  /**
   * A version of the logo for the light theme, where `logo` doesn't show
   * (AHEARTFULOFGAMES's is white line art).
   */
  logoOnLight?: string;
  startDate: string;
  /** Omit while the role is ongoing; the résumé shows "Present". */
  endDate?: string;
  name: string;
  description: string;
}

/** The companies on the résumé, newest first. */
export const companies: CompanyDetails[] = [
  {
    id: '07_freelance',
    logo: '/images/complogo/freelance-complogo.webp',
    startDate: '2025-12-01',
    name: 'Freelance',
    description: 'Consulting on an unannounced 3D action game under NDA.',
  },
  {
    id: '06_ahog',
    logo: '/images/complogo/aheartfulofgames-complogo.webp',
    logoOnLight: '/images/complogo/aheartfulofgames-mark.webp',
    startDate: '2020-01-01',
    endDate: '2025-08-15',
    name: 'AHEARTFULOFGAMES',
    description: `AHEARTFULOFGAMES was a studio focused on action-oriented games for kids and teenagers. Our focus was on making high quality games for kids and teens, which is a market segment usually mistreated in terms of creativity, mechanic complexity and content depth. We strived for rich worlds, fun challenges and credible social and visual representations on our work for several well known IPs, while working with tight production budgets.`,
  },
  {
    id: '05_ceu',
    url: 'https://www.uspceu.com',
    logo: '/images/complogo/ceusanpablo-complogo.webp',
    startDate: '2022-09-19',
    endDate: '2024-01-12',
    name: 'CEU San Pablo',
    description: `This private university gave me the chance to teach computer engineers and architects some basics about virtual environments through video games and level design, as well as some notions of game production.`,
  },
  {
    id: '04_utad',
    url: 'https://u-tad.com',
    logo: '/images/complogo/utad-complogo.webp',
    startDate: '2017-02-01',
    endDate: '2019-07-31',
    name: 'U-TAD',
    description: `I went back to the university that got me into video games to teach several subjects on Game Design. For 3 years I worked with more than 300 students on both basics and advanced subjects, usually related to core mechanics, mobile development, game production and project management. All the courses I taught can be found at the bottom of this page.`,
  },
  {
    id: '03_gamelearn',
    url: 'https://gamestrategies.io/en/',
    logo: '/images/complogo/gamelearn-complogo.webp',
    startDate: '2016-03-14',
    endDate: '2017-03-10',
    name: 'Gamelearn',
    description: `This company used video games to train employees on several fields, such as negotiation, human resources, time management, customer retention and many more. During my year I helped to port an older game to improve its UX and helped develop the processes to create games way more quickly and with better technology.`,
  },
  {
    id: '02_unusualwonder',
    logo: '/images/complogo/unusualwonder-complogo.webp',
    startDate: '2013-07-18',
    endDate: '2015-10-29',
    name: 'Unusual Wonder',
    description: `I started my journey in video games as an intern for 11 months, performing Level Designer tasks during most of that period. After that time, I was promoted to Junior Game Designer and started working on Fútbol Cuatro Fantasy (previously Epic Eleven) for the remainder of my time in the company, expanding further my responsibilities as designer and learning art and code from several seniors. It's also where I got my experience in mobile development: free-to-play monetization, screen flows to communicate scope, whiteboxing levels in Unity, balancing economies before and after release, and analyzing feedback to introduce new features.`,
  },
  {
    id: '01_pelta',
    logo: '/images/complogo/peltagames-complogo.webp',
    startDate: '2012-09-14',
    endDate: '2018-10-29',
    name: 'Pelta Games',
    description: `An informal community of wannabe developers who got together to have some fun and learn how to make games, alongside the other jobs I had at the time.`,
  },
];

/**
 * What I do, as opposed to the software I do it with (`tools.ts`). Every
 * skill here is one the site already shows: the home page's strengths, the
 * CV's bullets and the case studies. Keep them in step.
 */
export interface SkillGroup {
  name: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Level Design',
    skills: [
      'Traversal',
      'Combat arenas',
      'Cameras',
      'Blockout',
      'Modular kits',
      'Metrics',
      'Level flowcharts',
      'Puzzles',
      'Open-world maps',
    ],
  },
  {
    name: 'Game Design',
    skills: [
      'F2P monetization',
      'Economy balancing',
      'Screen flows',
      'Feedback analysis',
    ],
  },
  {
    name: 'Production',
    skills: [
      'Jira pipelines',
      'Scheduling',
      'Documentation',
      'Creative reviews',
      'External clients',
      'Outsourcing',
      'Localization',
    ],
  },
  {
    name: 'Leadership',
    skills: ['Team leadership', 'Mentoring', 'Teaching', 'Communication'],
  },
];

export interface Course {
  title: string;
  number: string;
  link: string;
  university: string;
}

/** The university courses I taught, at the foot of the page. */
export const courses: Course[] = [
  {
    title: 'Game Mechanics (I)',
    number: 'DIVI_2_1_DVI',
    link: 'https://st1.u-tad.com/media/2026/02/DIPI_2_1_Diseno_de_Videojuegos_I.pdf',
    university: 'U-TAD',
  },
  {
    title: 'Projects II',
    number: 'DIVI_2_A_PII',
    link: 'https://st1.u-tad.com/media/2025/08/DIVI_2_A_Proyectos_II.pdf',
    university: 'U-TAD',
  },
  {
    title: 'Design for New Platforms',
    number: 'DIVI_3_1_DNP',
    link: 'https://st1.u-tad.com/media/2025/08/DIVI_3_1_Diseno_de_sistemas_economia_y_mecanicas_avanzadas.pdf',
    university: 'U-TAD',
  },
  {
    title: 'A.I. for Game Designers',
    number: 'DIPI_4_2_PA',
    link: 'https://st1.u-tad.com/media/2026/02/DIPI_4_2_Programacion_Avanzada.pdf',
    university: 'U-TAD',
  },
  {
    title: '2D Game Design',
    number: 'DIVI_1_1_F2D3D',
    link: 'https://st1.u-tad.com/media/2025/08/DIVI_1_1_Fundamentos_de_2D_y_3D_para_videojuegos_I.pdf',
    university: 'U-TAD',
  },
  {
    title: 'Projects VI',
    number: 'DIVI_3_B_PVI',
    link: 'https://st1.u-tad.com/media/2025/08/DIVI_3_A_Proyectos_III.pdf',
    university: 'U-TAD',
  },
  {
    title: 'Game Mechanics',
    number: 'MA_GD_GM',
    link: 'https://u-tad.com/en/studies/masters-in-game-design',
    university: 'U-TAD',
  },
];
