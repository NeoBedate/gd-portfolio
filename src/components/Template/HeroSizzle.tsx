'use client';

import { useEffect, useRef, useState } from 'react';

import { PauseIcon, PlayChevron } from '@/components/Icons';
import { t } from '@/data/i18n/ui';
import type { Lang } from '@/lib/i18n';

interface HeroSizzleProps {
  src: string;
  poster: string;
  lang: Lang;
}

/**
 * A muted loop of my levels behind the headline. It plays only while the
 * hero is on screen, and not on its own for visitors who ask for reduced
 * motion (they see the poster). The button pauses or plays it for anyone,
 * and a pause sticks while the visitor scrolls.
 */
export default function HeroSizzle({ src, poster, lang }: HeroSizzleProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const text = t(lang).hero;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pausedByVisitor.current = true;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByVisitor.current) {
          video.play().catch(() => {
            // Autoplay refused (e.g. data saver): the poster stays.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      pausedByVisitor.current = false;
      video.play().catch(() => {});
    } else {
      pausedByVisitor.current = true;
      video.pause();
    }
  };

  return (
    <>
      <div className="hero-sizzle" aria-hidden="true">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <button
        type="button"
        className="hero-sizzle-toggle"
        onClick={toggle}
        aria-label={playing ? text.pauseVideo : text.playVideo}
      >
        {playing ? <PauseIcon size={18} /> : <PlayChevron size={18} />}
      </button>
    </>
  );
}
