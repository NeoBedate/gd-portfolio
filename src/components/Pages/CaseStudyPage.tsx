import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import CaseStudyFacts from '@/components/CaseStudy/CaseStudyFacts';
import CaseStudyList from '@/components/CaseStudy/CaseStudyList';
import CaseStudyNav from '@/components/CaseStudy/CaseStudyNav';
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
import type { ProjectDetails } from '@/content/en/projects';
import {
  caseStudyPath,
  getCaseStudies,
  getCaseStudy,
  nextCaseStudy,
} from '@/lib/caseStudies';
import { LANG_TAG, type Lang, localizePath } from '@/lib/i18n';
import { localizeProject } from '@/lib/localized';
import { createPageMetadata, type ShareImage } from '@/lib/metadata';
import { breadcrumbNode, SITE_URL, webPageNode } from '@/lib/schema';
import { t } from '@/lib/ui';
import { AUTHOR_NAME } from '@/lib/utils';

/**
 * The section menu lists the sections below it, and shows when there are
 * at least this many: a menu of one isn't one.
 */
const MIN_MENU_ENTRIES = 2;

/** One page per project with a slug, in each language. */
export function caseStudyStaticParams(): Array<{ slug: string }> {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

/** "Game · Role": the page's name in its structured data. */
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
 * Its source is `scripts/og-case-study.html`, rendered by `npm run og`,
 * which keeps it under 300 KB: WhatsApp drops larger images and shows no
 * preview at all.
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
    // The role is in the description and the share image, not here.
    title: project.searchName ?? project.name.trim(),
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
  const next = nextCaseStudy(slug);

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
          <CaseStudyNav
            next={next}
            lang={lang}
            className="case-study-nav--top"
          />

          <header className="case-study-header">
            <h1 className="game-detail-title case-study-title">{name}</h1>
            <CaseStudyFacts project={project} lang={lang} />
          </header>

          {/* The introduction (portfolio.css): the media with the results and
              the lessons under it, my role with the context beside them,
              then the problem cards across the page. */}
          <div className="case-study-intro">
            <ScreenshotViewer
              name={name}
              images={project.images ?? []}
              alts={project.imageAlts}
              trailer={project.trailer}
            />
            <div className="case-study-intro-main">
              <CaseStudyRole
                project={project}
                lang={lang}
                walkthroughId={ids.walkthrough}
              />
              <CaseStudyList
                headingId={ids.context}
                title={text.portfolio.context}
                items={project.context}
              />
            </div>
            <div className="case-study-intro-aside">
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
            </div>
          </div>
          <ProblemCards
            cards={project.problems}
            headingId={ids.problems}
            lang={lang}
          />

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

          {project.videos?.map((video, index) => (
            <ProjectVideoPlayer
              key={video.src}
              video={video}
              headingId={ids.videos[index] ?? ''}
              lang={lang}
            />
          ))}

          {/* Sections swap sides as they go: the first's text on the left,
              the second's on the right, and so on, counting every section,
              so each keeps its side whatever its neighbours show. */}
          {project.sections?.map((section, index) => (
            <CaseStudySection
              key={section.task}
              section={section}
              headingId={ids.sections[index] ?? ''}
              textSide={index % 2 === 0 ? 'start' : 'end'}
            />
          ))}

          <footer className="case-study-footer">
            <CaseStudyNav next={next} lang={lang} />
          </footer>
        </article>
      </LightboxProvider>
    </PageWrapper>
  );
}
