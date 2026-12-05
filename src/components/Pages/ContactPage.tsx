import type { Metadata } from 'next';

import EmailLink from '@/components/Contact/EmailLink';
import OpenToWork from '@/components/Contact/OpenToWork';
import CvLinks from '@/components/Template/CvLinks';
import PageWrapper from '@/components/Template/PageWrapper';
import TrackedLink from '@/components/Template/TrackedLink';
import { analyticsEvents } from '@/data/analytics';
import contact from '@/data/contact';
import type { Lang } from '@/lib/i18n';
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

  return (
    <PageWrapper mainClassName="page-main--contact" lang={lang}>
      {/* From 1024 px the title and the ways to reach me take the left six
          columns, Open to work the right six (contact.css). */}
      <section className="contact-page">
        <div className="contact-content">
          <header className="contact-header">
            <h1 className="page-title">{text.contact.title}</h1>
          </header>

          <div className="contact-email-block">
            <EmailLink />
            <p className="contact-hint">{text.contact.responseTime}</p>
            {linkedIn ? (
              <p className="contact-alt">
                {text.contact.findMeOn}{' '}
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
              </p>
            ) : null}
            <CvLinks className="contact-alt" from="contact" lang={lang} />
          </div>
        </div>

        <OpenToWork lang={lang} />
      </section>
    </PageWrapper>
  );
}
