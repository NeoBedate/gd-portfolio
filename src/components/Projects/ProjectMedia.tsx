'use client';

import { useCallback, useEffect, useRef } from 'react';

import { isVideo, posterFor } from '@/lib/media';

// Re-exported so existing client-side and test imports keep working; server
// code should import them from '@/lib/media'.
export { isVideo, posterFor };

interface ProjectMediaProps {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
  id?: string;
  /**
   * For clips: paused or playing, as set by a gallery's pause switch. Left
   * unset, a clip plays on screen unless the visitor asks for reduced motion.
   */
  paused?: boolean;
}

/**
 * A still image or a muted looping clip, chosen by file extension, so data
 * can mix both in the same slot. Clips download nothing but their poster
 * until they scroll into view, and pause again when they leave it. With
 * reduced motion they stay on their poster unless the visitor plays them.
 */
export default function ProjectMedia({
  src,
  alt = '',
  width,
  height,
  className,
  id,
  paused,
}: ProjectMediaProps) {
  if (!isVideo(src)) {
    return (
      // biome-ignore lint/performance/noImgElement: static export, images are pre-optimized WebP
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={className}
        id={id}
      />
    );
  }

  // Keyed by src so a new clip gets a fresh element and observer.
  return (
    <LoopingVideo
      key={src}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      id={id}
      paused={paused}
    />
  );
}

function LoopingVideo({
  src,
  alt,
  width,
  height,
  className,
  id,
  paused,
}: Required<Pick<ProjectMediaProps, 'src' | 'alt' | 'width' | 'height'>> &
  Pick<ProjectMediaProps, 'className' | 'id' | 'paused'>) {
  const ref = useRef<HTMLVideoElement>(null);
  const onScreen = useRef(false);
  // The switch's latest setting, for the observer's callback.
  const pausedRef = useRef(paused);

  // Plays while on screen, unless paused: by the switch once the visitor
  // has pressed it, and until then by a reduced-motion setting (the poster
  // stays, and the surrounding link still opens the clip).
  const update = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    const stopped =
      pausedRef.current ??
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (onScreen.current && !stopped) {
      video.play().catch(() => {
        // Autoplay refused (e.g. data saver): the poster stays.
      });
    } else {
      video.pause();
    }
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting;
        update();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [update]);

  // The switch was pressed: pause or play at once.
  useEffect(() => {
    if (pausedRef.current === paused) return;
    pausedRef.current = paused;
    update();
  }, [paused, update]);

  return (
    <video
      ref={ref}
      src={src}
      poster={posterFor(src)}
      width={width}
      height={height}
      className={className}
      id={id}
      aria-label={alt || undefined}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
