'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { t } from '@/data/i18n/ui';
import { navRoutes, routeHref, routeLabel } from '@/data/routes';
import { LANG_TAG, langFromPath, stripLang } from '@/lib/i18n';
import { isActiveRoute } from '@/lib/routes';

import CvButton from './CvButton';
import HomePlate from './HomePlate';
import LanguageSwitch from './LanguageSwitch';
import SiteMenu from './SiteMenu';
import ThemeToggle from './ThemeToggle';

interface NavigationProps {
  /** Whether the devlog has an update to show (read at build time). */
  withDevlog?: boolean;
}

/**
 * The bar on every page. From 1024 px: SRB, the home link, on the grid's
 * first column; the links; then the CV, language and theme. Below that,
 * SRB moves to the middle and opens the menu, which holds all of it.
 */
export default function Navigation({ withDevlog = false }: NavigationProps) {
  const pathname = usePathname();
  const lang = langFromPath(pathname);
  const englishPath = stripLang(pathname ?? '/');
  const text = t(lang);
  const links = navRoutes(withDevlog);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <HomePlate lang={lang} />

        <nav className="nav-links" aria-label={text.nav.primary}>
          {links.map((route) => {
            const active = isActiveRoute(englishPath, route.path);

            return (
              <Link
                key={route.path}
                href={routeHref(route, lang)}
                hrefLang={
                  route.englishOnly && lang !== 'en' ? LANG_TAG.en : undefined
                }
                className={`nav-link${active ? ' active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {routeLabel(route, lang)}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <CvButton lang={lang} from="header" className="nav-cv">
            {text.cv.button} <span aria-hidden="true">↓</span>
          </CvButton>
          <LanguageSwitch />
          <ThemeToggle />
        </div>

        <SiteMenu links={links} />
      </div>
    </header>
  );
}
