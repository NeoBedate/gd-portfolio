import Link from 'next/link';
import { type Lang, localizePath } from '@/lib/i18n';
import { openToWorkFor } from '@/lib/localized';
import { t } from '@/lib/ui';

/** The end of the page: what I'm looking for, and the way to reach me. */
export default function GetInTouch({ lang = 'en' }: { lang?: Lang }) {
  const text = t(lang).home;
  const openToWork = openToWorkFor(lang);

  return (
    <section
      className="home-section home-section--closing"
      aria-labelledby="home-closing-title"
    >
      <header className="home-section-header">
        <h2 id="home-closing-title" className="home-section-title">
          {text.openToWork}
        </h2>
      </header>

      <div className="home-closing">
        <div>
          <p className="home-closing-roles">{openToWork.roles}</p>
          <ul className="home-closing-facts">
            {openToWork.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
        <Link href={localizePath('/contact', lang)} className="button">
          {text.getInTouch} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
