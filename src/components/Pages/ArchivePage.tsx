import type { Metadata } from 'next';

import ArchiveList from '@/components/Archive/ArchiveList';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import data from '@/content/en/projects';
import { LANG_TAG, type Lang, localizePath } from '@/lib/i18n';
import { localizeProject } from '@/lib/localized';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, collectionPageNode, SITE_URL } from '@/lib/schema';
import { t } from '@/lib/ui';

export function archiveMetadata(lang: Lang): Metadata {
  return createPageMetadata({
    title: t(lang).archive.title,
    description: t(lang).archive.description,
    path: '/archive/',
    lang,
  });
}

export default function ArchivePage({ lang }: { lang: Lang }) {
  const text = t(lang);
  const url = `${SITE_URL}${localizePath('/archive/', lang)}`;
  const homeUrl = `${SITE_URL}${localizePath('/', lang)}`;
  const localized = data.map((p) => localizeProject(p, lang));
  const otherProjects = localized.filter((p) => p.other);
  const learningProjects = localized.filter((p) => p.learning);

  return (
    <PageWrapper mainClassName="page-main--archive" lang={lang}>
      <SchemaGraph
        nodes={[
          collectionPageNode({
            url,
            name: text.archive.title,
            description: text.archive.description,
            hasBreadcrumb: true,
            inLanguage: lang === 'en' ? undefined : LANG_TAG[lang],
          }),
          breadcrumbNode(url, [
            { name: lang === 'en' ? 'Home' : 'Inicio', url: homeUrl },
            { name: text.archive.title, url },
          ]),
        ]}
      />
      {/* The title and intro as on Portfolio, then the projects in its
          cards (archive.css). */}
      <section className="archive-page">
        <header className="archive-header">
          <h1 className="page-title">{text.archive.title}</h1>
        </header>
        <div className="page-intro">
          {text.archive.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <ArchiveList
          otherProjects={otherProjects}
          learningProjects={learningProjects}
          lang={lang}
        />
      </section>
    </PageWrapper>
  );
}
