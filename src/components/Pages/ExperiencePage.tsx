import type { Metadata } from 'next';

import Courses from '@/components/Experience/Courses';
import Education from '@/components/Experience/Education';
import Resume from '@/components/Experience/Resume';
import Skills from '@/components/Experience/Skills';
import Tools from '@/components/Experience/Tools';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import SectionNav from '@/components/Template/SectionNav';
import { courses, skillGroups } from '@/content/en/experience';
import degrees from '@/data/experience/degrees';
import { categories, tools } from '@/data/experience/tools';
import work from '@/data/experience/work';
import profile from '@/data/profile.json';
import { LANG_TAG, type Lang, localizePath } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, profilePageNode, SITE_URL } from '@/lib/schema';
import { t } from '@/lib/ui';

export function experienceMetadata(lang: Lang): Metadata {
  return createPageMetadata({
    title: t(lang).experience.title,
    description: t(lang).experience.description,
    path: '/experience/',
    lang,
  });
}

export default function ExperiencePage({ lang }: { lang: Lang }) {
  const text = t(lang);
  const url = `${SITE_URL}${localizePath('/experience/', lang)}`;
  const homeUrl = `${SITE_URL}${localizePath('/', lang)}`;

  return (
    <PageWrapper mainClassName="page-main--experience" lang={lang}>
      <SchemaGraph
        nodes={[
          profilePageNode({
            url,
            name: text.experience.title,
            description: text.experience.summary.join(' '),
            hasBreadcrumb: true,
            inLanguage: lang === 'en' ? undefined : LANG_TAG[lang],
          }),
          breadcrumbNode(url, [
            { name: lang === 'en' ? 'Home' : 'Inicio', url: homeUrl },
            { name: text.experience.title, url },
          ]),
        ]}
      />
      <section>
        <header>
          <h1 className="page-title">{text.experience.title}</h1>
        </header>
        <div className="experience-summary page-intro">
          {text.experience.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        {/* Print-only, but real markup rather than CSS `content`, so it is
              selectable, linkable, and reads from the shared profile. The
              screen layout carries these in the footer, which print hides. */}
        <address className="resume-print-contact">
          <a href={`${SITE_URL}/`}>{SITE_URL.replace(/^https?:\/\//, '')}</a>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span aria-hidden="true"> · </span>
          <a href={SITE_URL}>{SITE_URL}</a>
        </address>

        <SectionNav
          label={text.onThisPage}
          entries={(
            ['resume', 'skills', 'tools', 'education', 'courses'] as const
          ).map((id) => ({ id, label: text.experience[id] }))}
        />

        {/* The record on the left; from 1024 px the short lists stand
              beside it, as on About. */}
        <div className="experience-content experience-body">
          <div className="experience-record">
            <section id="resume" className="resume-section">
              <Resume data={work} lang={lang} />
            </section>
          </div>

          <div className="experience-aside">
            <section id="skills" className="skills-section">
              <Skills groups={skillGroups} lang={lang} />
            </section>

            <section id="tools" className="tools-section">
              <Tools tools={tools} categories={categories} lang={lang} />
            </section>

            <section id="education" className="education-section">
              <Education data={degrees} lang={lang} />
            </section>

            <section id="courses" className="courses-section">
              <Courses data={courses} lang={lang} />
            </section>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
