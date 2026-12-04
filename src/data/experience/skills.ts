/**
 * What I do, as opposed to the software I do it with (`tools.ts`). Every
 * skill here is one the site already shows: the home page's strengths, the
 * CV's bullets and the case studies. Keep them in step.
 */
export interface SkillGroup {
  name: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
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

export default skillGroups;
