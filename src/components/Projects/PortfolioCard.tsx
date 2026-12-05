import Link from 'next/link';
import type { ReactNode } from 'react';

import { t } from '@/data/i18n/ui';
import type { ProjectDetails } from '@/data/projects';
import type { Lang } from '@/lib/i18n';

import { cardYears } from './cardYears';

interface PortfolioCardProps {
  data: ProjectDetails;
  /**
   * Where the card leads: a page on this site (a case study), or another
   * site (a course page, a video), opened in a new tab. Without one, the
   * card links nowhere.
   */
  href?: string;
  lang?: Lang;
}

/**
 * A game on Portfolio and the Archive, in the vertical card Home uses
 * (game-card.css), but describing the game rather than selling it: its
 * dimensions, genre and year, the studio, and an overview.
 */
export default function PortfolioCard({
  data,
  href,
  lang = 'en',
}: PortfolioCardProps) {
  const { cardImage, coverImage, dimensions, genre, name, studio, overview } =
    data;
  const { from, to } = cardYears(data);
  const facts = [dimensions, genre].filter(Boolean).join(' · ');
  const title = name.trim();

  // The link covers the whole card (game-card.css).
  let heading: ReactNode = title;
  if (href && /^https?:\/\//.test(href)) {
    heading = (
      <a
        href={href}
        className="game-card-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        {title}
        <span className="sr-only"> {t(lang).opensInNewTab}</span>
      </a>
    );
  } else if (href) {
    heading = (
      <Link href={href} className="game-card-link">
        {title}
      </Link>
    );
  }

  return (
    <li className="game-card">
      {/* Lazy, like Home's cards. An eager image gets a preload hint, and
          Next prefetches Portfolio and the Archive from the header on every
          page, so a phone downloaded both pages' card art unasked. */}
      {/* biome-ignore lint/performance/noImgElement: static export, no next/image runtime */}
      <img
        className="game-card-image"
        src={cardImage ?? coverImage}
        alt=""
        width={960}
        height={540}
        loading="lazy"
        decoding="async"
      />
      <p className="game-card-meta">
        {facts}
        {from && (
          <>
            {facts ? ' · ' : ''}
            <time dateTime={from}>{from}</time>
          </>
        )}
        {to && (
          <>
            –<time dateTime={to}>{to}</time>
          </>
        )}
      </p>
      <h3 className="game-card-name">{heading}</h3>
      {studio ? <p className="game-card-accent">{studio}</p> : null}
      <p className="game-card-text">{overview}</p>
    </li>
  );
}
