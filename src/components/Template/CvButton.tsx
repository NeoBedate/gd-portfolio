import type { ReactNode } from 'react';

import { ChevronDownIcon, ChevronRightIcon } from '@/components/Icons';
import { analyticsEvents, type LinkPlacement } from '@/data/analytics';
import { cvDownloadsFor } from '@/data/cv';
import { t } from '@/data/i18n/ui';
import type { Lang } from '@/lib/i18n';

import TrackedLink from './TrackedLink';

interface CvButtonProps {
  lang: Lang;
  /** Reported with the download event; also keeps the note's id unique. */
  from: LinkPlacement;
  className: string;
  /** Which edge of the button the tooltip lines up with. */
  tooltipAlign?: 'start' | 'end';
  /**
   * How the button says which language the PDF is in: a tooltip on hover
   * and focus, or, in the phone menu where nothing hovers, a line under
   * the button pointing down to the language switch.
   */
  note?: 'tooltip' | 'below';
  children: ReactNode;
}

/**
 * Downloads the default (Level Design) CV in the page's language, saying
 * which language that is and where to change it.
 */
export default function CvButton({
  lang,
  from,
  className,
  tooltipAlign = 'end',
  note = 'tooltip',
  children,
}: CvButtonProps) {
  const [cv] = cvDownloadsFor(lang);
  const text = t(lang).cv;
  const noteId = `cv-tooltip-${from}`;

  return (
    <span className={`cv-button${note === 'below' ? ' cv-button--note' : ''}`}>
      <TrackedLink
        href={cv.href}
        className={className}
        download
        aria-label={text.buttonLabel}
        aria-describedby={noteId}
        event={analyticsEvents.cvDownload}
        eventData={{ cv: cv.label, lang, from }}
      >
        {children}
      </TrackedLink>
      {note === 'below' ? (
        <span id={noteId} className="cv-note">
          {text.menuNote}
          <ChevronDownIcon size={12} className="cv-chevron" />
        </span>
      ) : (
        <span
          id={noteId}
          role="tooltip"
          className={`cv-tooltip cv-tooltip--${tooltipAlign}`}
        >
          {text.tooltip}
          <ChevronRightIcon size={12} className="cv-chevron" />
        </span>
      )}
    </span>
  );
}
