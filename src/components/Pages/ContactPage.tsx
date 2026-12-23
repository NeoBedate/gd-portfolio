import type { Metadata } from 'next';
import Link from 'next/link';

import Door from '@/components/Contact/Door';
import CvButton from '@/components/Template/CvButton';
import PageWrapper from '@/components/Template/PageWrapper';
import TrackedLink from '@/components/Template/TrackedLink';
import { analyticsEvents } from '@/data/analytics';
import contact from '@/data/contact';
import profile from '@/data/profile.json';
import { type Lang, localizePath } from '@/lib/i18n';
import { homeContent, openToWorkFor } from '@/lib/localized';
import { createPageMetadata } from '@/lib/metadata';
import { t } from '@/lib/ui';

export function contactMetadata(lang: Lang): Metadata {
  return createPageMetadata({
    title: t(lang).nav.contact,
    description: t(lang).contact.description,
    path: '/contact/',
    lang,
  });
}

const linkedIn = contact.find((item) => item.label === 'LinkedIn');

export default function ContactPage({ lang }: { lang: Lang }) {
  const text = t(lang);
  const { fullTime, freelance, direct } = text.contact;
  const { currently } = homeContent(lang);

  return (
    <PageWrapper mainClassName="page-main--contact" lang={lang}>
      <section className="contact-page">
        <header className="contact-header">
          <h1 className="page-title">{text.contact.title}</h1>
          <div className="page-intro">
            <p>{text.contact.intro}</p>
          </div>
        </header>

        {/* Side by side from 1024 px, stacked below (contact.css). */}
        <div className="contact-doors">
          <Door
            door="full-time"
            text={fullTime}
            details={openToWorkFor(lang).details}
          >
            <CvButton
              lang={lang}
              from="contact"
              className="button button-secondary"
              tooltipAlign="start"
            >
              {text.cv.download}
            </CvButton>
          </Door>

          <Door
            door="freelance"
            text={freelance}
            details={[
              ...freelance.services,
              {
                label: freelance.rightNow,
                value: currently.map((item) => item.text).join(' · '),
              },
              freelance.available,
            ]}
          >
            <Link
              href={localizePath('/portfolio', lang)}
              className="button button-secondary"
            >
              {text.hero.seeWork}
            </Link>
          </Door>
        </div>

        <p className="contact-direct">
          {direct.writeTo}{' '}
          <TrackedLink
            href={`mailto:${profile.email}`}
            event={analyticsEvents.email}
            eventData={{ from: 'contact' }}
          >
            {profile.email}
          </TrackedLink>
          {linkedIn ? (
            <>
              {' '}
              {direct.findMeOn}{' '}
              <TrackedLink
                href={linkedIn.link}
                target="_blank"
                rel="noopener noreferrer"
                event={analyticsEvents.linkedIn}
                eventData={{ from: 'contact' }}
              >
                LinkedIn
                <span className="sr-only"> {text.opensInNewTab}</span>
              </TrackedLink>
            </>
          ) : null}
          . {direct.responseTime}
        </p>
      </section>
    </PageWrapper>
  );
}
