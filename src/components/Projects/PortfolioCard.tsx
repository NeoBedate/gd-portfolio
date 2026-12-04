import Link from 'next/link';

import type { ProjectDetails } from '@/data/projects';

import { cardYears } from './cardYears';

interface PortfolioCardProps {
  data: ProjectDetails;
  /** The game's case study; without one, the card links nowhere. */
  href?: string;
}

/**
 * A game on Portfolio, in the vertical card Home uses (game-card.css), but
 * describing the game rather than selling it: its dimensions, genre and
 * year, the studio, and an overview.
 */
export default function PortfolioCard({ data, href }: PortfolioCardProps) {
  const { cardImage, coverImage, dimensions, genre, name, studio, overview } =
    data;
  const { from, to } = cardYears(data);
  const facts = [dimensions, genre].filter(Boolean).join(' · ');

  return (
    <li className="game-card">
      {/* biome-ignore lint/performance/noImgElement: static export, no next/image runtime */}
      <img
        className="game-card-image"
        src={cardImage ?? coverImage}
        alt=""
        width={960}
        height={540}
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
      <h3 className="game-card-name">
        {href ? (
          // The link covers the whole card (game-card.css).
          <Link href={href} className="game-card-link">
            {name.trim()}
          </Link>
        ) : (
          name.trim()
        )}
      </h3>
      {studio ? <p className="game-card-accent">{studio}</p> : null}
      <p className="game-card-text">{overview}</p>
    </li>
  );
}
