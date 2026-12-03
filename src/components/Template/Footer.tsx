import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';

import { analyticsEvents } from '@/data/analytics';
import contacts from '@/data/contact';
import { cvDownloadsFor } from '@/data/cv';
import { t } from '@/data/i18n/ui';
import { navRoutes, routeHref, routeLabel } from '@/data/routes';
import { getAllDevlogEntries } from '@/lib/devlog';
import { DATE_LOCALE, type Lang, localizePath } from '@/lib/i18n';
import { AUTHOR_NAME, AUTHOR_ROLE, SITE_UPDATED } from '@/lib/utils';

import { MAIN_CONTENT_ID } from './mainContent';
import ThemePortrait from './ThemePortrait';
import TrackedLink from './TrackedLink';

// The footer renders at build time, so this is the date of the deploy.
function updatedLabel(lang: Lang): string {
  return SITE_UPDATED.toLocaleDateString(DATE_LOCALE[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Madrid',
  }); // e.g. '26 November 2026', '26 de noviembre de 2026'
}
const updatedIso = SITE_UPDATED.toLocaleDateString('en-CA', {
  timeZone: 'Europe/Madrid',
}); // e.g. '2026-11-26'

/** The header menu's two blocks: the work, then the rest. */
const GROUPS = ['work', 'more'] as const;

/**
 * A spec sheet of four cells ruled by hairlines, on the header's grid: you,
 * the pages, how to reach you and the CVs. The pages follow the header's
 * order and blocks, the devlog included once it has an update.
 */
export default function Footer({ lang = 'en' }: { lang?: Lang }) {
  const text = t(lang);
  const links = navRoutes(getAllDevlogEntries().length > 0);

  return (
    <footer className="site-footer">
      <div className="footer-sheet">
        <div className="footer-cell footer-cell--me">
          <Link href={localizePath('/', lang)} className="footer-home">
            <ThemePortrait width={96} height={96} alt="" />
            <span className="footer-name">{AUTHOR_NAME}</span>
          </Link>
          <p className="footer-role">{AUTHOR_ROLE}</p>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} ·{' '}
            <a
              href="https://github.com/NeoBedate/gd-portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              {text.footer.source}
              <span className="sr-only"> {text.opensInNewTab}</span>
            </a>
          </p>
          <p className="footer-updated">
            {text.footer.lastUpdated}{' '}
            <time dateTime={updatedIso}>{updatedLabel(lang)}</time>
          </p>
        </div>

        <nav
          className="footer-cell footer-cell--pages"
          aria-labelledby="footer-pages-label"
        >
          <span id="footer-pages-label" className="footer-label">
            {text.footer.explore}
          </span>
          <div className="footer-pages">
            {GROUPS.map((group) => (
              <ul key={group} className="footer-list">
                {links
                  .filter((route) => route.group === group)
                  .map((route) => (
                    <li key={route.path}>
                      <Link
                        href={routeHref(route, lang)}
                        hrefLang={
                          route.englishOnly && lang !== 'en' ? 'en' : undefined
                        }
                      >
                        {routeLabel(route, lang)}
                      </Link>
                    </li>
                  ))}
              </ul>
            ))}
          </div>
        </nav>

        <div className="footer-cell footer-cell--connect">
          <span id="footer-connect-label" className="footer-label">
            {text.footer.connect}
          </span>
          <ul
            className="footer-list footer-contacts"
            aria-labelledby="footer-connect-label"
          >
            {contacts.map(({ label, link, icon, event }) => {
              const content = (
                <>
                  <FontAwesomeIcon icon={icon} aria-hidden="true" />
                  {label}
                </>
              );
              return (
                <li key={label}>
                  {event ? (
                    <TrackedLink
                      href={link}
                      event={event}
                      eventData={{ from: 'footer' }}
                    >
                      {content}
                    </TrackedLink>
                  ) : (
                    <a href={link}>{content}</a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer-cell footer-cell--cv">
          <span id="footer-cv-label" className="footer-label">
            {text.footer.cvs}
          </span>
          <ul
            className="footer-list footer-cv-list"
            aria-labelledby="footer-cv-label"
          >
            {cvDownloadsFor(lang).map((cv) => (
              <li key={cv.href}>
                <TrackedLink
                  href={cv.href}
                  download
                  className="footer-button"
                  event={analyticsEvents.cvDownload}
                  eventData={{ cv: cv.label, lang, from: 'footer' }}
                >
                  {cv.label} <span aria-hidden="true">↓</span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-base">
        <p className="footer-legal">{text.footer.legal}</p>
        <a href={`#${MAIN_CONTENT_ID}`} className="footer-button footer-top">
          {text.footer.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
