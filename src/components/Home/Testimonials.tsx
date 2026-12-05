import Testimonial from '@/components/Testimonial/Testimonial';
import { homeTestimonials } from '@/content/testimonials';
import type { Lang } from '@/lib/i18n';
import { t } from '@/lib/ui';

export default function Testimonials({ lang = 'en' }: { lang?: Lang }) {
  if (homeTestimonials.length === 0) return null;

  return (
    <section className="home-section" aria-labelledby="home-testimonials-title">
      <header className="home-section-header">
        <h2 id="home-testimonials-title" className="home-section-title">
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
