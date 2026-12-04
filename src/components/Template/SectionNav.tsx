'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { NextIcon, PreviousIcon } from '@/components/Icons';

export interface SectionNavEntry {
  /** The id of the section's heading, or of an element that holds it. */
  id: string;
  label: string;
}

interface SectionNavProps {
  entries: readonly SectionNavEntry[];
  /** The menu's accessible name: "On this page". */
  label: string;
  className?: string;
}

/** How far below the menu a heading has to be to count as being read. */
const READING_LINE = 24;

/**
 * Where a section's heading text starts on screen: an entry may point at
 * the heading itself or at a section that opens with one, and headings
 * carry padding above their text.
 */
function headingTextTop(id: string): number | null {
  const target = document.getElementById(id);
  if (!target) return null;
  const heading = target.matches('h1, h2, h3, h4')
    ? target
    : (target.querySelector<HTMLElement>('h2, h3') ?? target);
  const padding = Number.parseFloat(getComputedStyle(heading).paddingTop);
  return heading.getBoundingClientRect().top + (padding || 0);
}

function prefersReducedMotion(): boolean {
  return Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
}

/**
 * The section menu of About, Experience and the case studies: one row of
 * switches in the header's glass that sticks under the header, with the
 * section being read lit.
 *
 * Nothing is lit until the menu sticks. Then the lit section is the last
 * one whose heading has passed a line just under the menu, or the last
 * section once the page can scroll no further. A click lights its section
 * at once and keeps it lit until the reader scrolls by hand, so the menu
 * doesn't flicker through the sections it passes on the way.
 *
 * The menu's top line sits on the header's once it sticks; from the moment
 * the two meet it drops its own (`data-joined`), so one line remains.
 */
export default function SectionNav({
  entries,
  label,
  className,
}: SectionNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLOListElement>(null);
  const picked = useRef(-1);
  const [current, setCurrent] = useState(-1);
  const [joined, setJoined] = useState(false);
  const [more, setMore] = useState({ back: false, forward: false });

  // Publish the menu's height, so a section reached from it (or from a
  // link to it) lands just below it: the root's scroll-padding reads
  // --section-nav-height (reset.css).
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const root = document.documentElement;
    const publish = () => {
      root.style.setProperty('--section-nav-height', `${nav.offsetHeight}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(nav);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--section-nav-height');
    };
  }, []);

  // Which section is being read, and whether the menu has met the header.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = nav.getBoundingClientRect();
      // Hidden (About's desktop layout has no menu): nothing to track.
      const shown = box.height > 0;
      const stickAt = Number.parseFloat(getComputedStyle(nav).top);
      const stuck = shown && box.top <= stickAt + 0.5;
      // The two lines meet one rule before the menu sticks.
      setJoined(shown && box.top <= stickAt + 1.5);

      let found = -1;
      if (stuck) {
        const line = box.bottom + READING_LINE;
        entries.forEach(({ id }, index) => {
          const top = headingTextTop(id);
          if (top !== null && top <= line) found = index;
        });
        const page = document.documentElement;
        if (window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
          found = entries.length - 1;
        }
      }
      setCurrent(picked.current >= 0 ? picked.current : found);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    // Scrolling by hand lets go of a section picked from the menu.
    const release = (event: Event) => {
      if (picked.current < 0) return;
      if (event.target instanceof Node && nav.contains(event.target)) return;
      picked.current = -1;
      schedule();
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const handOn = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    for (const type of handOn) {
      window.addEventListener(type, release, { passive: true });
    }
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      for (const type of handOn) window.removeEventListener(type, release);
    };
  }, [entries]);

  // Whether the row runs past either edge, for the arrows.
  const measureRow = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const end = row.scrollWidth - row.clientWidth;
    setMore({
      back: row.scrollLeft > 1,
      forward: end > 1 && row.scrollLeft < end - 1,
    });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    measureRow();
    row.addEventListener('scroll', measureRow, { passive: true });
    const observer = new ResizeObserver(measureRow);
    observer.observe(row);
    return () => {
      row.removeEventListener('scroll', measureRow);
      observer.disconnect();
    };
  }, [measureRow]);

  // Keep the lit switch in view when the row runs past the edges.
  useEffect(() => {
    const row = rowRef.current;
    const item = row?.children[current] as HTMLElement | undefined;
    if (!row || !item || row.scrollWidth <= row.clientWidth) return;
    const left = item.offsetLeft - row.clientWidth / 2 + item.offsetWidth / 2;
    row.scrollTo?.({
      left: Math.max(0, left),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [current]);

  const step = (direction: -1 | 1) => {
    const row = rowRef.current;
    row?.scrollBy?.({
      left: direction * row.clientWidth * 0.7,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <nav
      ref={navRef}
      className={className ? `section-nav ${className}` : 'section-nav'}
      aria-label={label}
      data-joined={joined || undefined}
    >
      <ol ref={rowRef} className="section-nav-row">
        {entries.map(({ id, label: name }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="section-nav-link"
              aria-current={index === current ? 'location' : undefined}
              onClick={() => {
                picked.current = index;
                setCurrent(index);
              }}
            >
              {name}
            </a>
          </li>
        ))}
      </ol>
      {/* For mouse users only: keyboards reach every switch with Tab, and
          touch screens swipe the row. */}
      <button
        type="button"
        className="section-nav-arrow section-nav-arrow--back"
        tabIndex={-1}
        aria-hidden="true"
        hidden={!more.back}
        onClick={() => step(-1)}
      >
        <PreviousIcon size={16} />
      </button>
      <button
        type="button"
        className="section-nav-arrow section-nav-arrow--forward"
        tabIndex={-1}
        aria-hidden="true"
        hidden={!more.forward}
        onClick={() => step(1)}
      >
        <NextIcon size={16} />
      </button>
    </nav>
  );
}
