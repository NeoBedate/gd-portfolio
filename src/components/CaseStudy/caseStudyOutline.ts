/**
 * What a case-study page contains, in page order: the media the lightbox
 * steps through, and the sections the section menu links to. Kept
 * next to the components that render those ids, and free of React so it
 * runs on the server and in tests.
 */

import type { UiStrings } from '@/data/i18n/ui';
import type { ProjectDetails } from '@/data/projects';
import { createUniqueHeadingIds } from '@/lib/anchors';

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
  /** The sections in page order, for the section menu. */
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
  const parts: Array<{ key: keyof CaseStudyIds; label: string }> = [];

  // The introduction first: the context beside the role, the results and
  // the lessons under the media, then the problem cards.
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
  // Then the details.
  if (has(project.walkthroughs)) {
    parts.push({ key: 'walkthrough', label: text.walkthrough });
  }
  for (const video of project.videos ?? []) {
    parts.push({ key: 'videos', label: video.title });
  }
  for (const section of project.sections ?? []) {
    parts.push({ key: 'sections', label: section.task });
  }

  const slugs = createUniqueHeadingIds(parts.map(({ label }) => label));
  const ids: CaseStudyIds = { videos: [], sections: [] };
  const entries = parts.map(({ key, label }, index) => {
    const id = slugs[index] ?? 'section';
    if (key === 'videos' || key === 'sections') ids[key].push(id);
    else ids[key] = id;
    return { id, label };
  });

  return { ids, entries };
}
