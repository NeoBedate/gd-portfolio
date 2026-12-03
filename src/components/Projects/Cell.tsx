import dayjs from 'dayjs';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';

import type { ProjectDetails } from '@/data/projects';

/** The year in a date string, or undefined when it is empty or invalid. */
function yearOf(date?: string): string | undefined {
  if (!date) return undefined;
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format('YYYY') : undefined;
}

/**
 * The card's years: the release year, or, for a project that was never
 * released, the first and last years it was worked on. Empty when neither
 * is known.
 */
function cardYears(project: ProjectDetails): { from?: string; to?: string } {
  const released = yearOf(project.publishingDate);
  if (released) return { from: released };

  const from = yearOf(project.startDate);
  const end = yearOf(project.endDate);
  if (!from) return {};
  return end && end !== from ? { from, to: end } : { from };
}

interface CellProps {
  data: ProjectDetails;
  /**
   * A page on this site the card opens (a case study). Without it, the card
   * opens the project's first link, or links nowhere.
   */
  href?: string;
}

const Cell: React.FC<CellProps> = ({ data, href }) => {
  const url = data.links?.[0]?.href;
  const {
    id,
    coverImage,
    dimensions,
    genre,
    name,
    studio,
    overview,
    selected,
  } = data;
  const { from, to } = cardYears(data);

  const content = (
    <div className="project-card-content">
      <p className="project-card-tag">
        {dimensions} · {genre}
        {from && (
          <>
            {' · '}
            <time dateTime={from}>{from}</time>
          </>
        )}
        {to && (
          <>
            –<time dateTime={to}>{to}</time>
          </>
        )}
      </p>
      <p className="project-card-name">{name}</p>
      <p className="project-card-studio">{studio}</p>
      <p className="project-card-overview">{overview}</p>
      <div className="project-card-details"></div>
      <div className="project-card-background">
        <Image
          loading="eager"
          className="project-card-image"
          src={coverImage}
          alt={name}
          width={128}
          height={128}
        />
        <div />
      </div>
    </div>
  );

  return (
    <article
      id={`project-card-${id}`}
      className={`project-card ${selected ? 'project-card-selected' : ''}`}
    >
      {href ? (
        <Link href={href} className="project-card-link">
          {content}
        </Link>
      ) : url ? (
        <a href={url} className="project-card-link">
          {content}
        </a>
      ) : (
        <div>{content}</div>
      )}
    </article>
  );
};

export default Cell;
