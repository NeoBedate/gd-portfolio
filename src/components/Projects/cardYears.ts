import dayjs from 'dayjs';

import type { ProjectDetails } from '@/content/en/projects';

/** The year in a date string, or undefined when it is empty or invalid. */
function yearOf(date?: string): string | undefined {
  if (!date) return undefined;
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format('YYYY') : undefined;
}

/**
 * A card's years: the release year, or, for a project that was never
 * released, the first and last years it was worked on. Empty when neither
 * is known.
 */
export function cardYears(project: ProjectDetails): {
  from?: string;
  to?: string;
} {
  const released = yearOf(project.publishingDate);
  if (released) return { from: released };

  const from = yearOf(project.startDate);
  const end = yearOf(project.endDate);
  if (!from) return {};
  return end && end !== from ? { from, to: end } : { from };
}
