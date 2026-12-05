/**
 * What a case-study page contains, in page order: the media the lightbox
 * steps through, and the sections the section menu links to. Kept
 * next to the components that render those ids, and free of React so it
 * runs on the server and in tests.
 */

import type { ProjectDetails } from '@/content/en/projects';
import { createUniqueHeadingIds } from '@/lib/anchors';
import type { UiStrings } from '@/lib/ui';

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface TocEntry {
  id: string;
  label: string;
}

/** The id of every section heading on a case-study page. */
export interface CaseStudyIds {
  walkthrough?: string;
  context?: string;
  videos: string[];
  sections: string[];
  problems?: string;
  results?: string;
  lessons?: string;
}

export interface CaseStudyOutline {
  ids: CaseStudyIds;
  /**
   * The sections below the section menu, in page order: the menu lists
   * nothing else.
   */
  entries: TocEntry[];
}

/** Every screenshot, image and clip on the page, in the order they appear. */
export function lightboxItems(project: ProjectDetails): LightboxItem[] {
  const items: LightboxItem[] = (project.images ?? []).map((src, index) => ({
    src,
    alt: project.imageAlts?.[index] ?? '',
  }));

  for (const section of project.sections ?? []) {
    if (section.taskImage) {
      items.push({
        src: section.taskImage,
        alt: section.taskImageAlt ?? '',
        caption: section.taskCaption,
      });
    }
    section.gifs.forEach((pair, pairIndex) => {
      pair.forEach((src, slot) => {
        items.push({
          src,
          alt: section.alts?.[pairIndex]?.[slot] ?? '',
          caption: section.captions[pairIndex],
        });
      });
    });
  }

  return items;
}

/**
 * The page's sections in order, each with an id made from its title
 * ("Level Guidelines" → #level-guidelines), so a section can be linked
 * from an email. The headings take their ids from here (see
 * CaseStudyWalkthrough, CaseStudyList, ProjectVideoPlayer,
 * CaseStudySection and ProblemCards).
 */
export function caseStudyOutline(
  project: ProjectDetails,
  text: UiStrings['portfolio'],
): CaseStudyOutline {
  const has = (list?: unknown[]) => Boolean(list && list.length > 0);
  const parts: Array<{
    key: keyof CaseStudyIds;
    label: string;
    /** Below the section menu, so listed in it. */
    inMenu?: boolean;
  }> = [];

  // The introduction first, above the menu: the context beside the role,
  // the results and the lessons under the media, then the problem cards.
  if (has(project.context)) {
    parts.push({ key: 'context', label: text.context });
  }
  if (has(project.results)) {
    parts.push({ key: 'results', label: text.results });
  }
  if (has(project.lessons)) {
    parts.push({ key: 'lessons', label: text.lessons });
  }
  if (has(project.problems)) {
    parts.push({ key: 'problems', label: text.problems });
  }
  // Then the details, below it.
  if (has(project.walkthroughs)) {
    parts.push({ key: 'walkthrough', label: text.walkthrough, inMenu: true });
  }
  for (const video of project.videos ?? []) {
    parts.push({ key: 'videos', label: video.title, inMenu: true });
  }
  for (const section of project.sections ?? []) {
    parts.push({ key: 'sections', label: section.task, inMenu: true });
  }

  const slugs = createUniqueHeadingIds(parts.map(({ label }) => label));
  const ids: CaseStudyIds = { videos: [], sections: [] };
  const entries: TocEntry[] = [];
  parts.forEach(({ key, label, inMenu }, index) => {
    const id = slugs[index] ?? 'section';
    if (key === 'videos' || key === 'sections') ids[key].push(id);
    else ids[key] = id;
    if (inMenu) entries.push({ id, label });
  });

  return { ids, entries };
}
