import Link from 'next/link';

import { t } from '@/data/i18n/ui';
import { type Lang, localizePath } from '@/lib/i18n';
import { AUTHOR_NAME, AUTHOR_ROLE } from '@/lib/utils';

/**
 * SRB, the home link on desktop. Hovering it, or reaching it with Tab,
 * unfolds the full name: the initials slide right as the rest of each word
 * fills in, then the name lifts and the role drops in under it. The
 * animation lives in navigation.css; below 1024 px SRB is the menu button
 * instead (SiteMenu).
 */
export default function HomePlate({ lang }: { lang: Lang }) {
  const text = t(lang).nav;
  const words = AUTHOR_NAME.split(' ');

  return (
    <span className="home-plate-slot">
      <Link
        href={localizePath('/', lang)}
        className="home-plate"
        aria-label={`${AUTHOR_NAME} — ${text.home}`}
      >
        <span className="home-plate-name" aria-hidden="true">
          {words.map((word) => (
            <span key={word} className="home-plate-word">
              {word.charAt(0)}
              <span className="home-plate-rest">
                <span>{word.slice(1)}</span>
              </span>
            </span>
          ))}
        </span>
        <span className="home-plate-role" aria-hidden="true">
          {AUTHOR_ROLE}
        </span>
      </Link>
      {/* The link's name already says where it goes; this is for the eye. */}
      <span className="home-plate-tooltip" aria-hidden="true">
        {text.homePage}
      </span>
    </span>
  );
}
