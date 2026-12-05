import dayjs from 'dayjs';
import Markdown from 'markdown-to-jsx';
import Link from 'next/link';
import type { ReactNode } from 'react';

import type { CompanyDetails } from '@/content/en/experience';
import type { ProjectDetails } from '@/content/en/projects';
import type { StudioJob } from '@/data/experience/work';
import { DATE_LOCALE, type Lang, localizePath } from '@/lib/i18n';
import { t } from '@/lib/ui';

interface JobProps {
  id: StudioJob;
  projectData: ProjectProps[];
  companyData: CompanyDetails;
  lang?: Lang;
}

export interface ProjectProps {
  data: ProjectDetails;
}

/**
 * 'Jan 2020' in English, 'Ene 2020' in Spanish: short months, so a job's
 * dates always fit on one line, whatever the language.
 */
export function shortMonthYear(date: string, lang: Lang): string {
  if (lang === 'en') return dayjs(date).format('MMM YYYY');
  const day = new Date(`${date}T12:00:00Z`);
  const month = day
    .toLocaleDateString(DATE_LOCALE[lang], { month: 'short', timeZone: 'UTC' })
    .replace('.', '');
  return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${day.getUTCFullYear()}`;
}

const DESCRIPTION_OPTIONS = {
  overrides: {
    code: {
      component: ({ children }: { children: ReactNode }) => <>{children}</>,
    },
    pre: {
      component: ({ children }: { children: ReactNode }) => <>{children}</>,
    },
  },
};

/** One role: the position, the game (linked to its case study when it has one) and what I did. */
function Role({ data, lang }: { data: ProjectDetails; lang: Lang }) {
  const { name, position, highlights, slug } = data;

  return (
    <section className="resume-role">
      <h4 className="resume-position">{position}</h4>
      <p className="resume-project">
        {slug ? (
          <Link href={localizePath(`/portfolio/${slug}/`, lang)}>
            {name}
            <span aria-hidden="true">{' '}→</span>
          </Link>
        ) : (
          name
        )}
      </p>
      {highlights?.length ? (
        <ul className="resume-points">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/**
 * A company on the résumé: its name, then its dates and logo (the rail,
 * which stays in view beside a long entry from 1024 px), then what the
 * company was and the roles I held there.
 */
export default function CompanyExperience({
  companyData,
  projectData,
  lang = 'en',
}: JobProps) {
  const { logo, logoOnLight, name, url, startDate, endDate, description } =
    companyData;

  return (
    <article className="resume-job">
      <h3 className="resume-company">
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
            <span aria-hidden="true"> ↗</span>
          </a>
        ) : (
          name
        )}
      </h3>
      <div className="resume-rail">
        <p className="resume-dates">
          {shortMonthYear(startDate, lang)} –{' '}
          {endDate ? (
            shortMonthYear(endDate, lang)
          ) : (
            <span className="resume-present">{t(lang).experience.present}</span>
          )}
        </p>
        {logoOnLight ? (
          <>
            {/* biome-ignore lint/performance/noImgElement: static export, no next/image runtime */}
            <img
              className="resume-logo resume-logo--on-light"
              src={logoOnLight}
              alt=""
              width={512}
              height={512}
              loading="lazy"
              decoding="async"
            />
            {/* biome-ignore lint/performance/noImgElement: static export, no next/image runtime */}
            <img
              className="resume-logo resume-logo--on-dark"
              src={logo}
              alt=""
              width={512}
              height={512}
              loading="lazy"
              decoding="async"
            />
          </>
        ) : (
          // biome-ignore lint/performance/noImgElement: static export, no next/image runtime
          <img
            className="resume-logo"
            src={logo}
            alt=""
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="resume-body">
        {description ? (
          <div className="resume-description">
            <Markdown options={DESCRIPTION_OPTIONS}>{description}</Markdown>
          </div>
        ) : null}
        {projectData.map(({ data }) => (
          <Role key={data.name} data={data} lang={lang} />
        ))}
      </div>
    </article>
  );
}
