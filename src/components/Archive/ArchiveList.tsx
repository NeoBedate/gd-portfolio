import PortfolioCard from '@/components/Projects/PortfolioCard';
import type { ProjectDetails } from '@/content/en/projects';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/ui';

export interface ArchiveListProps {
  /** Past jobs, already in the page's language. */
  otherProjects: ProjectDetails[];
  /** The indie games, already in the page's language. */
  learningProjects: ProjectDetails[];
  lang?: Lang;
}

/**
 * The Archive's two groups of projects, each under a title, in Portfolio's
 * vertical cards. A card opens the project's first link, if it has one.
 */
export default function ArchiveList({
  otherProjects,
  learningProjects,
  lang = 'en',
}: ArchiveListProps) {
  const text = t(lang).archive;
  const groups = [
    {
      id: 'archive-other-title',
      title: text.otherProjects,
      projects: otherProjects,
    },
    {
      id: 'archive-learning-title',
      title: text.learningProjects,
      projects: learningProjects,
    },
  ];

  return groups.map(
    ({ id, title, projects }) =>
      projects.length > 0 && (
        <section key={id} className="archive-projects" aria-labelledby={id}>
          <h2 id={id} className="projects-section-title">
            {title}
          </h2>
          <ul className="game-card-list">
            {projects.map((project) => (
              <PortfolioCard
                data={project}
                key={project.id}
                href={project.links?.[0]?.href}
                lang={lang}
              />
            ))}
          </ul>
        </section>
      ),
  );
}
