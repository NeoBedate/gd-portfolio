import Link from 'next/link';
import projects from '@/content/en/projects';
import { caseStudyPath } from '@/lib/caseStudies';
import { type Lang, localizePath } from '@/lib/i18n';
import { homeContent, localizeProject } from '@/lib/localized';
import { t } from '@/lib/ui';

export default function FeaturedGames({ lang = 'en' }: { lang?: Lang }) {
  const text = t(lang).home;
  const { featuredGames } = homeContent(lang);

  return (
    <section className="home-section" aria-labelledby="home-featured-title">
      <header className="home-section-header">
        <h2 id="home-featured-title" className="home-section-title">
          {text.selectedWork}
        </h2>
        <Link
          href={localizePath('/portfolio', lang)}
          className="nav-cv home-section-all"
        >
          {text.allProjects} <span aria-hidden="true">→</span>
        </Link>
      </header>

      <ul className="game-card-list">
        {featuredGames.map((game) => {
          const found = projects.find((p) => p.id === game.projectId);
          if (!found) return null;
          const project = localizeProject(found, lang);

          return (
            <li key={game.projectId} className="game-card">
              {/* biome-ignore lint/performance/noImgElement: Using native img to avoid next/image runtime overhead for static export */}
              <img
                className="game-card-image"
                src={project.cardImage}
                alt=""
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
              />
              <p className="game-card-meta">
                {game.ip} · {game.publisher}
              </p>
              <h3 className="game-card-name">
                {/* The link covers the whole card (game-card.css). */}
                <Link
                  href={localizePath(
                    project.slug ? caseStudyPath(project.slug) : '/portfolio/',
                    lang,
                  )}
                  className="game-card-link"
                >
                  {project.name.trim()}
                </Link>
              </h3>
              <p className="game-card-accent">{project.position}</p>
              <ul className="game-card-facts">
                {game.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
