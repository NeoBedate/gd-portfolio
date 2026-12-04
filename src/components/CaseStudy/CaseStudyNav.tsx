import Link from 'next/link';

import { t } from '@/data/i18n/ui';
import { localizeProject } from '@/data/localized';
import { type CaseStudyProject, caseStudyPath } from '@/lib/caseStudies';
import { type Lang, localizePath } from '@/lib/i18n';

interface CaseStudyNavProps {
  /** The case study the right-hand button leads to. */
  next?: CaseStudyProject;
  lang: Lang;
  className?: string;
}

/**
 * The two buttons at the top and at the foot of a case study, in the look
 * of the header's CV button: all projects on the left, the next game on
 * the right (the last game leads back to the first).
 */
export default function CaseStudyNav({
  next,
  lang,
  className,
}: CaseStudyNavProps) {
  const text = t(lang).portfolio;
  const nextProject = next && localizeProject(next, lang);

  return (
    <nav
      className={className ? `case-study-nav ${className}` : 'case-study-nav'}
      aria-label={text.otherProjects}
    >
      <Link href={localizePath('/portfolio/', lang)} className="nav-cv">
        <span aria-hidden="true">←</span>
        {text.allProjects}
      </Link>
      {next && nextProject && (
        <Link
          href={localizePath(caseStudyPath(next.slug), lang)}
          className="nav-cv case-study-nav-next"
        >
          {text.nextProject}: {nextProject.shortName ?? nextProject.name.trim()}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </nav>
  );
}
