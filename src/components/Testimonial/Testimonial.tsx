import { t } from '@/data/i18n/ui';
import type { Testimonial as TestimonialData } from '@/data/testimonials';
import type { Lang } from '@/lib/i18n';

/** A colleague's words, who said them, and a link to the full text. */
export default function Testimonial({
  testimonial,
  lang = 'en',
  className,
}: {
  testimonial: TestimonialData;
  lang?: Lang;
  className?: string;
}) {
  const text = t(lang);
  const { author, role, company, source } = testimonial;

  return (
    <figure className={['testimonial', className].filter(Boolean).join(' ')}>
      {/* Quoted in the language it was written in, which may not be the page's. */}
      <blockquote
        className="testimonial-quote"
        lang={testimonial.lang === lang ? undefined : testimonial.lang}
      >
        <p>{testimonial.text}</p>
      </blockquote>
      <figcaption className="testimonial-credit">
        <span className="testimonial-author">{author}</span>
        <span className="testimonial-role">
          {role} {text.testimonial.at} {company}
        </span>
        <a
          className="testimonial-source"
          href={source}
          target="_blank"
          rel="noopener noreferrer"
        >
          {text.testimonial.readFull}
          <span className="sr-only"> {text.opensInNewTab}</span>
        </a>
      </figcaption>
    </figure>
  );
}
