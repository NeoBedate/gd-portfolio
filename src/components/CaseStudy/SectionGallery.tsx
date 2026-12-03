'use client';

import { useEffect, useState } from 'react';

import {
  NextIcon,
  PauseIcon,
  PlayIcon,
  PreviousIcon,
} from '@/components/Icons';
import ProjectMedia from '@/components/Projects/ProjectMedia';
import { t } from '@/data/i18n/ui';
import { useLang } from '@/hooks/useLang';
import { isVideo } from '@/lib/media';

import { LightboxLink } from './Lightbox';

interface SectionGalleryProps {
  /** Pairs of clips or stills, shown one pair at a time. */
  pairs: string[][];
  /** Alt text for each item, in the same shape as `pairs`. */
  alts?: string[][];
  /** One caption per pair. */
  captions: string[];
}

/**
 * A case-study section's media: one pair at a time with its caption, and a
 * row of controls under it, as on a media player: previous, pause or play,
 * next. The arrows wrap around. The switch, in galleries that hold clips,
 * pauses or plays them, and keeps its setting while the visitor steps
 * through. Each item opens large in the lightbox.
 */
export default function SectionGallery({
  pairs,
  alts,
  captions,
}: SectionGalleryProps) {
  const lang = useLang();
  const text = t(lang);
  const [index, setIndex] = useState(0);
  // Unset until the visitor presses the switch: until then the clips play,
  // unless the visitor asks for reduced motion.
  const [pausedByVisitor, setPausedByVisitor] = useState<boolean>();
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  }, []);

  const count = pairs.length;
  if (count === 0) return null;

  const hasClips = pairs.some((pair) => pair.some(isVideo));
  const paused = pausedByVisitor ?? reduceMotion;

  const step = (direction: number) =>
    setIndex((current) => (current + direction + count) % count);

  return (
    <figure className="game-detail-section-gallery">
      <div className="game-detail-section-gifs">
        {pairs[index].map((src, slot) => (
          <LightboxLink src={src} key={src}>
            <ProjectMedia
              src={src}
              alt={alts?.[index]?.[slot] ?? ''}
              width={640}
              height={360}
              paused={pausedByVisitor}
            />
          </LightboxLink>
        ))}
      </div>
      {(count > 1 || hasClips) && (
        <div className="media-controls">
          {count > 1 && (
            <button
              type="button"
              className="media-control"
              onClick={() => step(-1)}
              aria-label={text.portfolio.previousMedia}
            >
              <PreviousIcon />
            </button>
          )}
          {hasClips && (
            <button
              type="button"
              className="media-control"
              onClick={() => setPausedByVisitor(!paused)}
              aria-label={
                paused ? text.portfolio.playClips : text.portfolio.pauseClips
              }
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
          )}
          {count > 1 && (
            <button
              type="button"
              className="media-control"
              onClick={() => step(1)}
              aria-label={text.portfolio.nextMedia}
            >
              <NextIcon />
            </button>
          )}
        </div>
      )}
      <figcaption className="game-detail-section-caption" aria-live="polite">
        {captions[index]}
      </figcaption>
    </figure>
  );
}
