import type { ProjectDetails } from '@/content/en/projects';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/ui';

import ProjectLinks from './ProjectLinks';

interface CaseStudyRoleProps {
  project: ProjectDetails;
  lang: Lang;
  /** The walkthrough heading's id, for the button that jumps to it. */
  walkthroughId?: string;
}

/**
 * My role on the project, what I owned (or, until that's written, the
 * responsibilities from the résumé) and the project's links other than
 * its store page.
 */
export default function CaseStudyRole({
  project,
  lang,
  walkthroughId,
}: CaseStudyRoleProps) {
  const text = t(lang).portfolio;

  return (
    <div className="case-study-role">
      <p className="game-detail-tasks-label">{text.myRole}</p>
      <p className="game-detail-role">{project.position}</p>
      {project.roleDetail && (
        <p className="case-study-role-detail">{project.roleDetail}</p>
      )}
      {project.summary && (
        <p className="game-detail-overview">{project.summary.trim()}</p>
      )}
      <h2 className="game-detail-tasks-label">
        {project.ownership ? text.owned : text.responsibilities}
      </h2>
      <ul className="game-detail-tasks">
        {(project.ownership ?? project.highlights).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {/* The store page is among the facts. */}
      <ProjectLinks
        links={(project.links ?? []).filter((link) => link.kind !== 'steam')}
        lang={lang}
        walkthrough={project.walkthroughs?.[0]}
        walkthroughId={walkthroughId}
      />
    </div>
  );
}
