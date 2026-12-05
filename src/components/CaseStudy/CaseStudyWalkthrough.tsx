'use client';

import { useState } from 'react';

import { PlayIcon } from '@/components/Icons';
import type { Walkthrough } from '@/content/en/projects';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/ui';

interface CaseStudyWalkthroughProps {
  /** The heading's id, linked from the top of the page and the menu. */
  headingId: string;
  name: string;
  walkthroughs: Walkthrough[];
  lang: Lang;
}

/** YouTube's privacy-enhanced player, started by the press that loads it. */
function embedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;
}

/**
 * My narrated walkthrough, with a switch between its versions. Until the
 * visitor presses play it is a still served from this site, so YouTube
 * loads nothing (and sets nothing) on a plain visit. Switching versions
 * stops the one playing.
 */
export default function CaseStudyWalkthrough({
  headingId,
  name,
  walkthroughs,
  lang,
}: CaseStudyWalkthroughProps) {
  const ui = t(lang);
  const text = ui.portfolio;
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);

  const current = walkthroughs[selected];
  if (!current) return null;
  const version = text.walkthroughVersion[current.version];

  const choose = (index: number) => {
    setSelected(index);
    setPlaying(false);
  };

  return (
    <section
      className="game-detail-section case-study-walkthrough"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="game-detail-section-title">
        {text.walkthrough}
      </h2>

      {walkthroughs.length > 1 && (
        <fieldset className="case-study-walkthrough-versions">
          <legend className="sr-only">{text.walkthroughVersions}</legend>
          {walkthroughs.map((walkthrough, index) => (
            <button
              key={walkthrough.youtubeId}
              type="button"
              className={`button case-study-walkthrough-version${index === selected ? '' : ' button-secondary'}`}
              aria-pressed={index === selected}
              onClick={() => choose(index)}
            >
              {text.walkthroughVersion[walkthrough.version]}{' '}
              <span aria-hidden="true">·</span> {walkthrough.duration}
            </button>
          ))}
        </fieldset>
      )}

      <figure className="case-study-video-figure">
        <div className="case-study-walkthrough-frame">
          {playing ? (
            <iframe
              className="game-detail-video"
              src={embedUrl(current.youtubeId)}
              title={`${text.walkthrough}: ${name} (${version}, ${current.duration})`}
              width={1280}
              height={720}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              className="case-study-walkthrough-poster"
              onClick={() => setPlaying(true)}
              aria-label={`${text.playWalkthrough}: ${version}, ${current.duration}`}
            >
              {/* biome-ignore lint/performance/noImgElement: static export, images are pre-optimized WebP */}
              <img
                src={current.poster}
                alt={`${text.walkthrough}: ${name}`}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <span className="game-detail-play-btn-icon" aria-hidden="true">
                <PlayIcon />
              </span>
              <span className="case-study-walkthrough-duration">
                {current.duration}
              </span>
            </button>
          )}
        </div>
        <figcaption className="case-study-video-caption">
          {text.walkthroughNote}{' '}
          <a
            href={`https://youtu.be/${current.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {text.watchOnYouTube}
            <span className="sr-only"> {ui.opensInNewTab}</span>
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
