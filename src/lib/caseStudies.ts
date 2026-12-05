/**
 * The case-study pages: one per project that has a `slug`, at
 * `/portfolio/<slug>/` (and `/es/portfolio/<slug>/`), in the order the
 * projects appear in `projects.ts`.
 */

import data, { type ProjectDetails } from '@/content/en/projects';

export { caseStudyPath, legacyHash } from './caseStudyLinks';

/** A project that has its own page. */
export type CaseStudyProject = ProjectDetails & { slug: string };

export function hasCaseStudy(
  project: ProjectDetails,
): project is CaseStudyProject {
  return Boolean(project.slug);
}

/** Every project with a page, in portfolio order. */
export function getCaseStudies(): CaseStudyProject[] {
  return data.filter(hasCaseStudy);
}

export function getCaseStudy(slug: string): CaseStudyProject | undefined {
  return getCaseStudies().find((project) => project.slug === slug);
}

/**
 * The case study after this one, in portfolio order; the last leads back
 * to the first.
 */
export function nextCaseStudy(slug: string): CaseStudyProject | undefined {
  const all = getCaseStudies();
  const index = all.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return all[(index + 1) % all.length];
}
