'use client';

import Markdown from 'markdown-to-jsx';
import { Children, type ReactNode } from 'react';
import SectionNav from '@/components/Template/SectionNav';
import { createUniqueHeadingIds } from '@/lib/anchors';
import { extractLogMarker } from '@/lib/logEntry';
import SiteLink from './SiteLink';

interface AboutContentProps {
  markdown: string;
  /** Accessible name of the section menu. */
  navLabel?: string;
}

const LOG_VARIANT = 'about-section--log';
/** A short list of links to websites, each showing its address. */
const LINKS_VARIANT = 'about-section--compact about-section--links';

/**
 * A single log entry, with any leading temporal marker lifted into the gutter.
 *
 * markdown-to-jsx has already parsed the entry, so the marker lives in the
 * first child when that child is plain text. Entries that open with a link or
 * with no marker at all keep their text intact and simply leave the gutter
 * empty — the alternative would be rewording the source to fit the layout.
 */
function LogEntry({ children }: { children?: ReactNode }) {
  const nodes = Children.toArray(children);
  const [first, ...rest] = nodes;
  const extracted = typeof first === 'string' ? extractLogMarker(first) : null;

  if (!extracted) {
    return (
      <li className="log-entry">
        <span className="log-entry-marker" />
        <span className="log-entry-body">{children}</span>
      </li>
    );
  }

  return (
    <li className="log-entry">
      <span className="log-entry-marker">{extracted.marker}</span>
      <span className="log-entry-body">
        {extracted.rest}
        {rest}
      </span>
    </li>
  );
}

const LOG_MARKDOWN_OPTIONS = {
  overrides: { li: { component: LogEntry } },
};

const LINKS_MARKDOWN_OPTIONS = {
  overrides: { a: { component: SiteLink } },
};

interface AboutSection {
  body: string;
  id: string;
  title: string;
}

interface ParsedAboutSection {
  body: string;
  title: string;
}

/**
 * Sections whose lists are chronological get the log treatment: entries
 * hang off a spine with a tick each, the same device the resume uses.
 * The rest stay as plain lists, because order carries no meaning there.
 */
const sectionVariants: Record<string, string> = {
  'Historical shenanigans': 'about-section--log',
  'Non-gaming stuff': 'about-section--compact',
  'Life inspirations': 'about-section--compact',
  'I get around': 'about-section--compact',
  'Websites from People I Admire': LINKS_VARIANT,
  // The same sections in Spanish (src/content/es/about.ts).
  'Mis batallitas': 'about-section--log',
  'Más allá de los videojuegos': 'about-section--compact',
  'Lo que me inspira': 'about-section--compact',
  'Por el mundo': 'about-section--compact',
  'Webs de gente que admiro': LINKS_VARIANT,
};

function splitAboutMarkdown(markdown: string) {
  const trimmed = markdown.trim();
  const introHeading = '# Intro';

  if (!trimmed.startsWith(introHeading)) {
    return {
      intro: '',
      sections: parseSections(trimmed),
    };
  }

  const withoutIntroHeading = trimmed.slice(introHeading.length).trimStart();
  const nextHeadingIndex = withoutIntroHeading.search(/\n# /);

  if (nextHeadingIndex === -1) {
    return {
      intro: withoutIntroHeading.trim(),
      sections: [] as AboutSection[],
    };
  }

  return {
    intro: withoutIntroHeading.slice(0, nextHeadingIndex).trim(),
    sections: parseSections(
      withoutIntroHeading.slice(nextHeadingIndex + 1).trim(),
    ),
  };
}

function parseSections(markdown: string): AboutSection[] {
  const sections: ParsedAboutSection[] = markdown
    .split(/\n(?=# )/)
    .map((section) => section.trim())
    .filter((section) => section !== '')
    .map((section) => {
      const [heading, ...rest] = section.split('\n');

      return {
        title: heading.replace(/^#\s+/, '').trim(),
        body: rest.join('\n').trim(),
      };
    });

  const sectionIds = createUniqueHeadingIds(
    sections.map((section) => section.title),
  );

  return sections.map((section, index) => ({
    ...section,
    id: sectionIds[index] ?? 'section',
  }));
}

function getSectionClassName(title: string) {
  const variant = sectionVariants[title];
  return variant ? `about-section ${variant}` : 'about-section';
}

function isLogSection(title: string) {
  return sectionVariants[title] === LOG_VARIANT;
}

function markdownOptionsFor(title: string) {
  const variant = sectionVariants[title];
  if (variant === LOG_VARIANT) return LOG_MARKDOWN_OPTIONS;
  if (variant === LINKS_VARIANT) return LINKS_MARKDOWN_OPTIONS;
  return undefined;
}

function AboutSectionView({ section }: { section: AboutSection }) {
  return (
    <section className={getSectionClassName(section.title)}>
      <h2>
        {/* The id is on the link, not the heading: the link's top is the
            text's, however many lines the title takes (a two-line title
            rises above its heading box on wide screens). */}
        <a
          id={section.id}
          href={`#${section.id}`}
          className="about-section-heading-link"
        >
          <span>{section.title}</span>
          <span className="about-section-heading-hash" aria-hidden="true">
            #
          </span>
        </a>
      </h2>
      <Markdown options={markdownOptionsFor(section.title)}>
        {section.body}
      </Markdown>
    </section>
  );
}

export default function AboutContent({
  markdown,
  navLabel = 'On this page',
}: AboutContentProps) {
  const { intro, sections } = splitAboutMarkdown(markdown);
  // The log takes most of the width and the other sections stack beside
  // it; on narrower screens they follow it, in the same order.
  const log = sections.filter((section) => isLogSection(section.title));
  const others = sections.filter((section) => !isLogSection(section.title));
  const ordered = [...log, ...others];

  return (
    <article className="about-content">
      {intro ? (
        <div className="about-intro">
          <Markdown>{intro}</Markdown>
        </div>
      ) : null}
      {ordered.length > 0 ? (
        <SectionNav
          entries={ordered.map(({ id, title }) => ({ id, label: title }))}
          label={navLabel}
        />
      ) : null}
      <div className="about-body">
        {log.length > 0 ? (
          <div className="about-log">
            {log.map((section) => (
              <AboutSectionView key={section.id} section={section} />
            ))}
          </div>
        ) : null}
        {others.length > 0 ? (
          <div className="about-aside">
            {others.map((section) => (
              <AboutSectionView key={section.id} section={section} />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
