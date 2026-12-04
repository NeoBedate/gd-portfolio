import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import CaseStudyFacts from '@/components/CaseStudy/CaseStudyFacts';
import CaseStudyList from '@/components/CaseStudy/CaseStudyList';
import CaseStudyPager from '@/components/CaseStudy/CaseStudyPager';
import CaseStudyRole from '@/components/CaseStudy/CaseStudyRole';
import CaseStudySection from '@/components/CaseStudy/CaseStudySection';
import CaseStudyWalkthrough from '@/components/CaseStudy/CaseStudyWalkthrough';
import {
  caseStudyOutline,
  lightboxItems,
} from '@/components/CaseStudy/caseStudyOutline';
import { LightboxProvider } from '@/components/CaseStudy/Lightbox';
import ProblemCards from '@/components/CaseStudy/ProblemCards';
import ProjectVideoPlayer from '@/components/CaseStudy/ProjectVideoPlayer';
import ScreenshotViewer from '@/components/CaseStudy/ScreenshotViewer';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import SectionNav from '@/components/Template/SectionNav';
import Testimonial from '@/components/Testimonial/Testimonial';
import { t } from '@/data/i18n/ui';
import { localizeProject } from '@/data/localized';
import type { ProjectDetails } from '@/data/projects';
import {
  caseStudyNeighbours,
  caseStudyPath,
  getCaseStudies,
  getCaseStudy,
} from '@/lib/caseStudies';
import { LANG_TAG, type Lang, localizePath } from '@/lib/i18n';
import { createPageMetadata, type ShareImage } from '@/lib/metadata';
import { breadcrumbNode, SITE_URL, webPageNode } from '@/lib/schema';
import { AUTHOR_NAME } from '@/lib/utils';

/** The section menu shows on pages with at least this many sections. */
const MIN_MENU_ENTRIES = 4;

/** One page per project with a slug, in each language. */
export function caseStudyStaticParams(): Array<{ slug: string }> {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

/** "Game · Role", e.g. for the page title. */
function caseStudyTitle(project: ProjectDetails): string {
  return `${project.name.trim()} · ${project.position}`;
}

/** The role, the game and the first highlight, for search and link previews. */
function caseStudyDescription(project: ProjectDetails, lang: Lang): string {
  const on = lang === 'es' ? 'en' : 'on';
  const lead = `${project.position} ${on} ${project.name.trim()}.`;
  return project.highlights[0] ? `${lead} ${project.highlights[0]}` : lead;
}

/**
 * The case study's own link-preview image, the same in both languages.
 * Its source is `scripts/og-case-study.html`; keep it under 300 KB, or
 * WhatsApp drops it and shows no preview at all.
 */
export function caseStudyShareImage(
  slug: string,
  project: ProjectDetails,
): ShareImage {
  const name = project.name.trim();
  return {
    url: `/images/og/${slug}.jpg`,
    width: 1200,
    height: 630,
    alt: `${name} · ${project.position} · ${AUTHOR_NAME}`,
  };
}

export function caseStudyMetadata(slug: string, lang: Lang): Metadata {
  const found = getCaseStudy(slug);
  if (!found) return {};
  const project = localizeProject(found, lang);

  return createPageMetadata({
    title: caseStudyTitle(project),
    description: caseStudyDescription(project, lang),
    path: caseStudyPath(slug),
    lang,
    image: caseStudyShareImage(slug, project),
  });
}

export default function CaseStudyPage({
  slug,
  lang,
}: {
  slug: string;
  lang: Lang;
}) {
  const found = getCaseStudy(slug);
  if (!found) notFound();

  const project = localizeProject(found, lang);
  const text = t(lang);
  const name = project.name.trim();
  const { previous, next } = caseStudyNeighbours(slug);

  const portfolioPath = localizePath('/portfolio/', lang);
  const { ids, entries } = caseStudyOutline(project, text.portfolio);
  const url = `${SITE_URL}${localizePath(caseStudyPath(slug), lang)}`;

  return (
    <PageWrapper mainClassName="page-main--portfolio" lang={lang}>
      <SchemaGraph
        nodes={[
          webPageNode({
            url,
            name: caseStudyTitle(project),
            description: caseStudyDescription(project, lang),
            hasBreadcrumb: true,
            inLanguage: lang === 'en' ? undefined : LANG_TAG[lang],
          }),
          breadcrumbNode(url, [
            {
              name: lang === 'en' ? 'Home' : 'Inicio',
              url: `${SITE_URL}${localizePath('/', lang)}`,
            },
            {
              name: text.portfolio.title,
              url: `${SITE_URL}${portfolioPath}`,
            },
            { name, url },
          ]),
        ]}
      />

      {/* Every image and clip on the page opens in one lightbox. */}
      <LightboxProvider items={lightboxItems(project)}>
        <article className="game-detail case-study">
          <p className="case-study-back case-study-back--top">
            <Link href={portfolioPath}>
              <span aria-hidden="true">←</span>
              {text.portfolio.allProjects}
            </Link>
          </p>

          <header className="case-study-header">
            <h1 className="game-detail-title case-study-title">{name}</h1>
            <p className="game-detail-tag">
              {[project.dimensions, project.genre].filter(Boolean).join(' · ')}
            </p>
            <CaseStudyFacts project={project} lang={lang} />
            {project.tech && project.tech.length > 0 && (
              <div className="game-detail-tech">
                <p className="game-detail-tech-label">{text.portfolio.tech}</p>
                {project.tech.map((tool) => (
                  <span key={tool} className="tech-tag">
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="game-detail-responsibilities">
            <ScreenshotViewer
              name={name}
              images={project.images ?? []}
              alts={project.imageAlts}
              trailer={project.trailer}
            />
            <CaseStudyRole
              project={project}
              lang={lang}
              walkthroughId={ids.walkthrough}
            />
          </div>

          {/* Short pages don't need one. */}
          {entries.length >= MIN_MENU_ENTRIES && (
            <SectionNav entries={entries} label={text.onThisPage} />
          )}

          {project.walkthroughs && ids.walkthrough && (
            <CaseStudyWalkthrough
              headingId={ids.walkthrough}
              name={name}
              walkthroughs={project.walkthroughs}
              lang={lang}
            />
          )}

          <CaseStudyList
            headingId={ids.context}
            title={text.portfolio.context}
            items={project.context}
          />

          {project.videos?.map((video, index) => (
            <ProjectVideoPlayer
              key={video.src}
              video={video}
              headingId={ids.videos[index] ?? ''}
              lang={lang}
            />
          ))}

          {project.sections?.map((section, index) => (
            <CaseStudySection
              key={section.task}
              section={section}
              headingId={ids.sections[index] ?? ''}
            />
          ))}

          <ProblemCards
            cards={project.problems}
            headingId={ids.problems}
            lang={lang}
          />
          {project.quote && (
            <Testimonial
              testimonial={project.quote}
              lang={lang}
              className="case-study-quote"
            />
          )}
          <CaseStudyList
            headingId={ids.results}
            title={text.portfolio.results}
            items={project.results}
          />
          <CaseStudyList
            headingId={ids.lessons}
            title={text.portfolio.lessons}
            items={project.lessons}
          />

          <CaseStudyPager previous={previous} next={next} lang={lang} />
        </article>
      </LightboxProvider>
    </PageWrapper>
  );
}
