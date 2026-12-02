import Testimonial from '@/components/Testimonial/Testimonial';
import { t } from '@/data/i18n/ui';
import { homeTestimonials } from '@/data/testimonials';
import type { Lang } from '@/lib/i18n';

export default function Testimonials({ lang = 'en' }: { lang?: Lang }) {
  if (homeTestimonials.length === 0) return null;

  return (
    <section className="home-section" aria-labelledby="home-testimonials-title">
      <header className="home-section-header">
        <h2 id="home-testimonials-title" className="home-section-kicker">
          {t(lang).home.testimonials}
        </h2>
      </header>

      <div className="home-testimonials">
        {homeTestimonials.map((testimonial) => (
          <Testimonial
            key={testimonial.text}
            testimonial={testimonial}
            lang={lang}
          />
        ))}
      </div>
    </section>
  );
}
