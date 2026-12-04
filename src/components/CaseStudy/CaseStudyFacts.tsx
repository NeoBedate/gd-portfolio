import type { IconDefinition } from '@fortawesome/fontawesome-common-types';
import { faSteam } from '@fortawesome/free-brands-svg-icons/faSteam';
import { faUnity } from '@fortawesome/free-brands-svg-icons/faUnity';
import { faUnrealEngine } from '@fortawesome/free-brands-svg-icons/faUnrealEngine';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { ReactNode } from 'react';

import { t } from '@/data/i18n/ui';
import type { ProjectDetails } from '@/data/projects';
import type { Lang } from '@/lib/i18n';

import { monthYear } from './monthYear';

interface CaseStudyFactsProps {
  project: ProjectDetails;
  lang: Lang;
}

/** Engines shown by their logo; any other is shown by name. */
const ENGINE_ICONS: Record<string, IconDefinition> = {
  Unity: faUnity,
  'Unreal Engine': faUnrealEngine,
};

/** A logo in place of a name: the name stays for screen readers and as a tooltip. */
function FactIcon({ icon, name }: { icon: IconDefinition; name: string }) {
  return (
    <>
      <FontAwesomeIcon icon={icon} aria-hidden="true" />
      <span className="sr-only">{name}</span>
    </>
  );
}

interface Fact {
  label: string;
  value: ReactNode;
  /** Long values (a studio name in capitals, a list) get two columns. */
  wide?: boolean;
}

/** One group of facts, as a spec table of cells. */
function FactList({ facts, className }: { facts: Fact[]; className: string }) {
  const present = facts.filter((fact) => Boolean(fact.value));
  if (present.length === 0) return null;
  return (
    <dl className={className}>
      {present.map(({ label, value, wide }) => (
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

/**
 * The credits block under a case study's title, in two groups: the engine
 * and the store page, by their logos, then studio, publisher, genre,
 * release, team, my time on the project, platforms and tech stack. Facts
 * the data doesn't have are left out.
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
  const engineIcon = project.engine && ENGINE_ICONS[project.engine];

  const logos: Fact[] = [
    {
      label: text.engine,
      value:
        project.engine && engineIcon ? (
          <span className="case-study-fact-icon" title={project.engine}>
            <FactIcon icon={engineIcon} name={project.engine} />
          </span>
        ) : (
          project.engine
        ),
    },
    {
      label: text.store,
      value: steam && (
        <a
          href={steam.href}
          className="case-study-fact-icon"
          title={steam.label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FactIcon icon={faSteam} name={steam.label} />
          <span className="sr-only"> {strings.opensInNewTab}</span>
        </a>
      ),
    },
  ];

  const facts: Fact[] = [
    { label: text.studio, value: project.studio, wide: true },
    { label: text.publisher, value: project.publisher },
    { label: text.genre, value: genre, wide: true },
    { label: text.releaseDate, value: release },
    { label: text.team, value: project.team },
    { label: text.onProject, value: onProject },
    {
      label: text.platforms,
      value: project.platforms?.join(', '),
      wide: true,
    },
    { label: text.techStack, value: project.tech?.join(', '), wide: true },
  ];

  // Laid out in portfolio.css: the logos beside the rest from 1024 px,
  // above it below.
  return (
    <div
      className="case-study-facts-group"
      role="group"
      aria-label={text.facts}
    >
      <FactList
        facts={logos}
        className="case-study-facts case-study-facts--logos"
      />
      <FactList facts={facts} className="case-study-facts" />
    </div>
  );
}
