'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { LANG_TAG, LANGS, langFromPath, switchLangPath } from '@/lib/i18n';
import { t } from '@/lib/ui';

/**
 * EN ES as one switch: the lit block marks the page's language, and a click
 * anywhere on it goes to the same page in the other language (or to its
 * home page, for pages that exist in one language only). It is a plain
 * link, so it works without JavaScript and every language keeps its own
 * URL. The header stays mounted across the change, so the block slides.
 */
export default function LanguageSwitch() {
  const pathname = usePathname();
  const current = langFromPath(pathname);
  const other = LANGS.find((lang) => lang !== current) ?? current;
  const goTo = t(other).languageSwitch.goTo;

  // The root layout is shared by both languages and stays mounted across the
  // switch, so <html lang> has to follow the page from here.
  useEffect(() => {
    document.documentElement.lang = LANG_TAG[current];
  }, [current]);

  return (
    <Link
      href={switchLangPath(pathname, other)}
      hrefLang={LANG_TAG[other]}
      lang={LANG_TAG[other]}
      className={`lang-switch lang-switch--${current}`}
      aria-label={`${other.toUpperCase()}: ${goTo}`}
      title={goTo}
    >
      {LANGS.map((lang) => (
        <span
          key={lang}
          className={`lang-switch-key${lang === current ? ' lang-switch-key--current' : ''}`}
          aria-hidden="true"
        >
          {lang.toUpperCase()}
        </span>
      ))}
      <span className="lang-switch-knob" aria-hidden="true" />
    </Link>
  );
}
