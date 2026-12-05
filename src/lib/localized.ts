/**
 * Page content in the language of the page. English is the source
 * (`src/content/en/`); the Spanish files (`src/content/es/`) hold only the
 * text, and anything they leave out falls back to English.
 */

import { aboutMarkdown as aboutEn } from '@/content/en/about';
import type {
  CompanyDetails,
  Course,
  SkillGroup,
} from '@/content/en/experience';
import * as homeEn from '@/content/en/home';
import openToWorkEn, { type OpenToWork } from '@/content/en/openToWork';
import type { ProjectDetails } from '@/content/en/projects';
import { aboutMarkdown as aboutEs } from '@/content/es/about';
import {
  companyDescriptions,
  courseTitles,
  skillGroupNames,
  skillNames,
  toolCategories,
} from '@/content/es/experience';
import * as homeEs from '@/content/es/home';
import openToWorkEs from '@/content/es/openToWork';
import projectsEs from '@/content/es/projects';
import type { Lang } from '@/lib/i18n';

export function homeContent(lang: Lang) {
  const {
    heroTagline,
    featuredGames,
    stats,
    philosophy,
    strengths,
    currently,
  } = homeEn;
  if (lang === 'en') {
    return {
      heroTagline,
      featuredGames,
      stats,
      philosophy,
      strengths,
      currently,
    };
  }

  return {
    heroTagline: homeEs.heroTagline,
    featuredGames: featuredGames.map((game) => ({
      ...game,
      facts: homeEs.featuredFacts[game.projectId] ?? game.facts,
    })),
    stats: homeEs.stats,
    philosophy: homeEs.philosophy,
    strengths: homeEs.strengths,
    currently: homeEs.currently,
  };
}

export function openToWorkFor(lang: Lang): OpenToWork {
  return lang === 'es' ? openToWorkEs : openToWorkEn;
}

export function aboutMarkdownFor(lang: Lang): string {
  return lang === 'es' ? aboutEs : aboutEn;
}

/** A project with its text in the given language. */
export function localizeProject(
  project: ProjectDetails,
  lang: Lang,
): ProjectDetails {
  if (lang === 'en') return project;
  const { videos, sections, ...text } = projectsEs[project.id] ?? {};
  return {
    ...project,
    ...text,
    // Only the text is translated; the files come from the English entry.
    videos: project.videos?.map((video, index) => ({
      ...video,
      ...videos?.[index],
    })),
    sections: project.sections?.map((section, index) => {
      const { comparisons, maps, metrics, pipeline, ...sectionText } =
        sections?.[index] ?? {};
      return {
        ...section,
        ...sectionText,
        // The text comes from Spanish; the days and owners stay English.
        pipeline: section.pipeline && {
          ...section.pipeline,
          title: pipeline?.title ?? section.pipeline.title,
          intro: pipeline?.intro ?? section.pipeline.intro,
          owners: pipeline?.owners ?? section.pipeline.owners,
          total: pipeline?.total ?? section.pipeline.total,
          tasks: section.pipeline.tasks.map((task, i) => ({
            ...task,
            ...pipeline?.tasks[i],
          })),
        },
        metrics: section.metrics && {
          ...section.metrics,
          title: metrics?.title ?? section.metrics.title,
          intro: metrics?.intro ?? section.metrics.intro,
          scale: metrics?.scale ?? section.metrics.scale,
          gaps: section.metrics.gaps.map((gap, i) => ({
            ...gap,
            ...metrics?.gaps[i],
          })),
          heights: section.metrics.heights.map((height, i) => ({
            ...height,
            ...metrics?.heights[i],
          })),
          groups: metrics?.groups ?? section.metrics.groups,
        },
        comparisons: section.comparisons?.map((comparison, i) => ({
          ...comparison,
          ...comparisons?.[i],
        })),
        maps: section.maps?.map((map, i) => {
          const mapText = maps?.[i];
          return {
            ...map,
            alt: mapText?.alt ?? map.alt,
            caption: mapText?.caption ?? map.caption,
            annotations: map.annotations.map((annotation, j) => ({
              ...annotation,
              label: mapText?.labels[j] ?? annotation.label,
            })),
            beatChart: map.beatChart && {
              ...map.beatChart,
              title: mapText?.beatChart?.title ?? map.beatChart.title,
              caption: mapText?.beatChart?.caption ?? map.beatChart.caption,
              beats: map.beatChart.beats.map((beat, j) => ({
                ...beat,
                label: mapText?.beatChart?.labels[j] ?? beat.label,
              })),
            },
          };
        }),
      };
    }),
  };
}

/** A company with its description in the given language. */
export function localizeCompany(
  company: CompanyDetails,
  lang: Lang,
): CompanyDetails {
  if (lang === 'en') return company;
  return {
    ...company,
    description: companyDescriptions[company.id] ?? company.description,
  };
}

export function courseTitle(course: Course, lang: Lang): string {
  return lang === 'es'
    ? (courseTitles[course.number] ?? course.title)
    : course.title;
}

/** A tool category's label; the English name stays its key. */
export function toolCategoryLabel(name: string, lang: Lang): string {
  return lang === 'es' ? (toolCategories[name] ?? name) : name;
}

/** The skill groups with their names and skills in the given language. */
export function localizeSkillGroups(
  groups: SkillGroup[],
  lang: Lang,
): SkillGroup[] {
  if (lang === 'en') return groups;
  return groups.map((group) => ({
    name: skillGroupNames[group.name] ?? group.name,
    skills: group.skills.map((skill) => skillNames[skill] ?? skill),
  }));
}
