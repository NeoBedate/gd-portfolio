'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import PortfolioCard from '@/components/Projects/PortfolioCard';
import { t } from '@/data/i18n/ui';
import type { ProjectDetails } from '@/data/projects';
import { useLang } from '@/hooks/useLang';
import { caseStudyPath, legacyHash } from '@/lib/caseStudyLinks';
import { localizePath } from '@/lib/i18n';

export interface ProjectsListWrap {
  /** The selected projects, already in the page's language. */
  projects: ProjectDetails[];
}

const ProjectList: React.FC<ProjectsListWrap> = ({ projects }) => {
  const lang = useLang();
  const text = t(lang).portfolio;
  const router = useRouter();

  const pageOf = (project: ProjectDetails) =>
    project.slug ? localizePath(caseStudyPath(project.slug), lang) : undefined;

  // Old links such as /portfolio/#dragons opened the game in a panel on this
  // page. Each game has its own page now, so send them there.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const project = projects.find((p) => p.slug && legacyHash(p.id) === hash);
    if (project?.slug) {
      router.replace(localizePath(caseStudyPath(project.slug), lang));
    }
  }, [projects, router, lang]);

  return (
    <section className="portfolio-page">
      <header className="portfolio-header">
        <h1 className="page-title">{text.title}</h1>
      </header>
      <div className="page-intro">
        {text.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      {projects.length > 0 && (
        <section
          className="portfolio-projects"
          aria-labelledby="portfolio-selected-title"
        >
          <h2 id="portfolio-selected-title" className="projects-section-title">
            {text.selectedProjects}
          </h2>
          <ul className="game-card-list">
            {projects.map((project) => (
              <PortfolioCard
                data={project}
                key={project.id}
                href={pageOf(project)}
                lang={lang}
              />
            ))}
          </ul>
        </section>
      )}

      {/* The rest of the work, past jobs and indie games, lives on the
          Archive; the tooltip says so (language.css). The button sits at
          the right, so the tooltip opens leftwards from its end. */}
      <p className="portfolio-archive">
        <span className="archive-link">
          <Link
            href={localizePath('/archive/', lang)}
            className="nav-cv archive-button"
            aria-describedby="portfolio-archive-note"
          >
            {text.archiveLink}
            <span aria-hidden="true"> →</span>
          </Link>
          <span
            id="portfolio-archive-note"
            role="tooltip"
            className="cv-tooltip cv-tooltip--end"
          >
            {text.archiveNote}
          </span>
        </span>
      </p>
    </section>
  );
};

export default ProjectList;
