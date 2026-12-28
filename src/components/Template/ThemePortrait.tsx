import { AUTHOR_NAME } from '@/lib/utils';

interface ThemePortraitProps {
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  /** Empty where the name is already written next to it. */
  alt?: string;
}

/**
 * Portrait image component.
 *
 * Uses native <img> instead of next/image to:
 * - Avoid shipping next/image runtime for static export
 * - Reduce client-side JavaScript bundle
 */

export default function ThemePortrait({
  width,
  height,
  priority = false,
  className = '',
  alt = AUTHOR_NAME,
}: ThemePortraitProps) {
  return (
    <span className="theme-portrait">
      {/* biome-ignore lint/performance/noImgElement: Using native img to avoid next/image runtime overhead for static export */}
      <img
        src="/images/me.webp"
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  );
}
