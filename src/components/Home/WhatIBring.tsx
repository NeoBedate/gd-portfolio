import type { Lang } from '@/lib/i18n';
import { homeContent } from '@/lib/localized';
import { t } from '@/lib/ui';

export default function WhatIBring({ lang = 'en' }: { lang?: Lang }) {
  const { philosophy, strengths } = homeContent(lang);

  return (
    <section
      className="home-section home-section--strengths"
      aria-labelledby="home-strengths-title"
    >
      <header className="home-section-header">
        <h2 id="home-strengths-title" className="home-section-title">
          {t(lang).home.whatIBring}
        </h2>
      </header>

      <p className="home-philosophy">{philosophy}</p>

      <ul className="home-strengths-list">
        {strengths.map((strength) => (
          <li key={strength.title} className="home-strength">
            <h3>{strength.title}</h3>
            <p>{strength.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
