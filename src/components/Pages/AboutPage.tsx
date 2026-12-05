import type { Metadata } from 'next';

import AboutContent from '@/components/About/Sections';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { LANG_TAG, type Lang, localizePath } from '@/lib/i18n';
import { aboutMarkdownFor } from '@/lib/localized';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, profilePageNode, SITE_URL } from '@/lib/schema';
import { t } from '@/lib/ui';

export function aboutMetadata(lang: Lang): Metadata {
  return createPageMetadata({
    title: t(lang).nav.about,
    description: t(lang).about.description,
    path: '/about/',
    lang,
  });
}

export default function AboutPage({ lang }: { lang: Lang }) {
  const text = t(lang);
  const url = `${SITE_URL}${localizePath('/about/', lang)}`;
  const homeUrl = `${SITE_URL}${localizePath('/', lang)}`;
  const inLanguage = lang === 'en' ? undefined : LANG_TAG[lang];

  return (
    <PageWrapper mainClassName="page-main--about" lang={lang}>
      <SchemaGraph
        nodes={[
          profilePageNode({
            url,
            name: text.nav.about,
            description: text.about.description,
            hasBreadcrumb: true,
            inLanguage,
          }),
          breadcrumbNode(url, [
            { name: lang === 'en' ? 'Home' : 'Inicio', url: homeUrl },
            { name: text.nav.about, url },
          ]),
        ]}
      />
      <section className="about-page">
        <header className="about-header">
          <h1 className="about-title">{text.about.title}</h1>
        </header>
        <AboutContent
          markdown={aboutMarkdownFor(lang)}
          navLabel={text.onThisPage}
        />
      </section>
    </PageWrapper>
  );
}
