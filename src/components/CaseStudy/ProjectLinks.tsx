import { t } from '@/data/i18n/ui';
import type { ProjectLink, Walkthrough } from '@/data/projects';
import type { Lang } from '@/lib/i18n';

interface ProjectLinksProps {
  links: ProjectLink[];
  lang: Lang;
  /** When the page has a walkthrough, the first button jumps down to it. */
  walkthrough?: Walkthrough;
  /** The walkthrough heading's id. */
  walkthroughId?: string;
}

/** Buttons to the walkthrough, the project's store page, videos, documents… */
export default function ProjectLinks({
  links,
  lang,
  walkthrough,
  walkthroughId,
}: ProjectLinksProps) {
  const jump = walkthrough && walkthroughId;
  if (links.length === 0 && !jump) return null;
  const text = t(lang);

  return (
    <ul className="case-study-links" aria-label={text.portfolio.links}>
      {jump && (
        <li>
          <a
            href={`#${walkthroughId}`}
            className="button case-study-walkthrough-jump"
          >
            {/* The spaces keep the words apart for screen readers; the
                flex gap spaces them on screen. */}
            <span aria-hidden="true">▶</span> {text.portfolio.walkthrough}{' '}
            <span aria-hidden="true">·</span> {walkthrough.duration}
          </a>
        </li>
      )}
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="button button-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
            <span className="sr-only"> {text.opensInNewTab}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
