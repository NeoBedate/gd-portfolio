import type { ReactNode } from 'react';

import { t } from '@/data/i18n/ui';
import type { ProjectDetails } from '@/data/projects';
import type { Lang } from '@/lib/i18n';

import { monthYear } from './monthYear';

interface CaseStudyFactsProps {
  project: ProjectDetails;
  lang: Lang;
}

interface Fact {
  label: string;
  value: ReactNode;
  /** Long values (a studio name in capitals, a list) get two columns. */
  wide?: boolean;
}

/**
 * The credits block under a case study's title: studio, publisher, genre,
 * release, team, my time on the project and the store page, then the
 * platforms, engine and tech stack. Facts the data doesn't have are left
 * out.
 */
export default function CaseStudyFacts({ project, lang }: CaseStudyFactsProps) {
  const strings = t(lang);
  const text = strings.portfolio;

  const onProject =
    project.startDate && project.endDate
      ? `${monthYear(project.startDate, lang)} – ${monthYear(project.endDate, lang)}`
      : undefined;
  const release =
    project.status === 'in-progress'
      ? text.inProgress
      : project.publishingDate
        ? monthYear(project.publishingDate, lang)
        : undefined;
  const genre = [project.dimensions, project.genre].filter(Boolean).join(' · ');
  const steam = project.links?.find((link) => link.kind === 'steam');

  const facts: Fact[] = [
    { label: text.studio, value: project.studio, wide: true },
    { label: text.publisher, value: project.publisher },
    { label: text.genre, value: genre, wide: true },
    { label: text.releaseDate, value: release },
    { label: text.team, value: project.team },
    { label: text.onProject, value: onProject },
    {
      label: text.store,
      value: steam && (
        <a href={steam.href} target="_blank" rel="noopener noreferrer">
          {steam.label}
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> {strings.opensInNewTab}</span>
        </a>
      ),
    },
    {
      label: text.platforms,
      value: project.platforms?.join(', '),
      wide: true,
    },
    { label: text.engine, value: project.engine },
    { label: text.techStack, value: project.tech?.join(', '), wide: true },
  ];

  return (
    <dl className="case-study-facts" aria-label={text.facts}>
      {facts
        .filter((fact) => Boolean(fact.value))
        .map(({ label, value, wide }) => (
          <div
            key={label}
            className={
              wide ? 'case-study-fact case-study-fact--wide' : 'case-study-fact'
            }
          >
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}
