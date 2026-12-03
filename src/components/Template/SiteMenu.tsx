'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  type FocusEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { ChevronDownIcon } from '@/components/Icons';
import { t } from '@/data/i18n/ui';
import profile from '@/data/profile.json';
import { type Route, routeHref, routeLabel } from '@/data/routes';
import { useScrollLock } from '@/hooks/useScrollLock';
import { LANG_TAG, langFromPath, localizePath, stripLang } from '@/lib/i18n';
import { isActiveRoute } from '@/lib/routes';
import { AUTHOR_NAME } from '@/lib/utils';

import CvButton from './CvButton';
import LanguageSwitch from './LanguageSwitch';
import ThemeToggle from './ThemeToggle';

const MENU_ID = 'site-menu';

/** From this width the header shows the full bar instead (header.css). */
const DESKTOP_QUERY = '(min-width: 1024px)';

const GROUPS = ['work', 'more'] as const;

/**
 * Below 1024 px, SRB sits in the middle of the bar and opens the menu: the
 * name (home), the work, the rest, the CV, language and theme. It is a
 * disclosure rather than a dialog, so SRB itself stays the way back: it
 * closes the menu, and so do Esc, a tap on the shaded page, tabbing out of
 * the menu and going to another page.
 */
export default function SiteMenu({ links }: { links: Route[] }) {
  const pathname = usePathname();
  const lang = langFromPath(pathname);
  const englishPath = stripLang(pathname ?? '/');
  const text = t(lang);
  const [open, setOpen] = useState(false);
  const [shownPath, setShownPath] = useState(pathname);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // A new page (any link here, the language switch included) closes it.
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpen(false);
  }

  const close = useCallback(() => setOpen(false), []);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    // Widening the window to the full bar hides the menu; close it too, so
    // the page doesn't stay locked behind a menu nobody can see.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onWiden = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onWiden);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onWiden);
    };
  }, [open]);

  // Tabbing past the last item closes the menu, so focus never ends up on
  // the page behind the shade.
  const onBlur = (event: FocusEvent) => {
    const next = event.relatedTarget;
    if (next instanceof Node && !root.current?.contains(next)) setOpen(false);
  };

  const homeActive = englishPath === '/';

  return (
    <div
      ref={root}
      className={`site-menu${open ? ' site-menu--open' : ''}`}
      onBlur={onBlur}
    >
      <button
        ref={button}
        type="button"
        className="site-menu-button"
        aria-expanded={open}
        aria-controls={MENU_ID}
        aria-label={`${profile.logoText}, ${text.nav.menu.toLowerCase()}`}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <span aria-hidden="true">{profile.logoText}</span>
        <ChevronDownIcon size={14} className="site-menu-chevron" />
      </button>

      <div className="site-menu-veil" onClick={close} aria-hidden="true" />

      <div
        id={MENU_ID}
        className="site-menu-panel"
        aria-hidden={!open}
        inert={!open}
      >
        {/* The scrolling lives on this inner box: a scroll container with a
            backdrop-filter of its own draws no blur in Chromium. */}
        <div className="site-menu-scroll">
          <nav aria-label={text.nav.primary}>
            <Link
              href={localizePath('/', lang)}
              className={`site-menu-home${homeActive ? ' active' : ''}`}
              aria-current={homeActive ? 'page' : undefined}
              onClick={close}
            >
              {AUTHOR_NAME}
            </Link>
            {GROUPS.map((group) => (
              <ul key={group} className="site-menu-group">
                {links
                  .filter((route) => route.group === group)
                  .map((route) => {
                    const active = isActiveRoute(englishPath, route.path);

                    return (
                      <li key={route.path}>
                        <Link
                          href={routeHref(route, lang)}
                          hrefLang={
                            route.englishOnly && lang !== 'en'
                              ? LANG_TAG.en
                              : undefined
                          }
                          className={`site-menu-link${active ? ' active' : ''}`}
                          aria-current={active ? 'page' : undefined}
                          onClick={close}
                        >
                          {routeLabel(route, lang)}
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            ))}
          </nav>

          <div className="site-menu-cv">
            <CvButton
              lang={lang}
              from="menu"
              className="site-menu-cv-button"
              note="below"
            >
              {text.cv.download} <span aria-hidden="true">↓</span>
            </CvButton>
          </div>

          <div className="site-menu-row">
            <span>{text.languageSwitch.label}</span>
            <LanguageSwitch />
          </div>
          <div className="site-menu-row">
            <span>{text.theme.label}</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
