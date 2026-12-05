import type { ProjectVideo } from '@/content/en/projects';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/ui';

interface ProjectVideoPlayerProps {
  video: ProjectVideo;
  /** The heading's id (caseStudyOutline). */
  headingId: string;
  lang: Lang;
}

/**
 * A full video with sound and the browser's own controls. Nothing but the
 * poster downloads until the visitor presses play.
 */
export default function ProjectVideoPlayer({
  video,
  headingId,
  lang,
}: ProjectVideoPlayerProps) {
  return (
    <section
      className="game-detail-section case-study-video"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="game-detail-section-title">
        {video.title}
      </h2>
      <figure className="case-study-video-figure">
        <video
          className="case-study-video-player"
          controls
          preload="none"
          playsInline
          poster={video.poster}
          width={video.width}
          height={video.height}
        >
          <source src={video.src} type="video/mp4" />
        </video>
        <figcaption className="case-study-video-caption">
          <span>{video.description}</span>{' '}
          <span className="case-study-video-credit">
            {t(lang).portfolio.videoCredit}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
