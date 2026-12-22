import { type ReactNode, useId } from 'react';

import TrackedLink from '@/components/Template/TrackedLink';
import { analyticsEvents } from '@/data/analytics';
import profile from '@/data/profile.json';

interface DoorProps {
  /** Reported with the email click, so the two doors can be told apart. */
  door: 'full-time' | 'freelance';
  text: { label: string; title: string; button: string; subject: string };
  details: { label: string; value: string }[];
  /** The second button, beside the email one. */
  children: ReactNode;
}

/**
 * One way to work with me: what it covers, and a button that starts an
 * email with its subject already written.
 */
export default function Door({ door, text, details, children }: DoorProps) {
  const titleId = useId();

  return (
    <section className="contact-door" aria-labelledby={titleId}>
      <header>
        <p className="contact-door-label">{text.label}</p>
        <h2 id={titleId} className="contact-door-title">
          {text.title}
        </h2>
      </header>

      <dl className="contact-door-list">
        {details.map((detail) => (
          <div key={detail.label} className="contact-door-row">
            <dt>{detail.label}</dt>
            <dd>{detail.value}</dd>
          </div>
        ))}
      </dl>

      <div className="contact-door-actions">
        <TrackedLink
          href={`mailto:${profile.email}?subject=${encodeURIComponent(text.subject)}`}
          className="button"
          event={analyticsEvents.email}
          eventData={{ from: 'contact', door }}
        >
          {text.button} <span aria-hidden="true">→</span>
        </TrackedLink>
        {children}
      </div>
    </section>
  );
}
