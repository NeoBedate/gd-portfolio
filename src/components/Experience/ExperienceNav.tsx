'use client';

import React, { useEffect, useRef, useState } from 'react';

import { t } from '@/data/i18n/ui';
import type { Lang } from '@/lib/i18n';

const sections = [
  { key: 'skills', id: 'skills' },
  { key: 'resume', id: 'resume' },
  { key: 'education', id: 'education' },
  { key: 'courses', id: 'courses' },
] as const;

const ExperienceNav: React.FC<{ lang?: Lang }> = ({ lang = 'en' }) => {
  // Nothing is lit until the reader reaches a section, as in the case
  // studies' bar: at the top of the page none is being read yet.
  const [activeSection, setActiveSection] = useState('');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header

      let reached = '';
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          reached = sections[i].id;
          break;
        }
      }
      setActiveSection(reached);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Set initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On phones the bar is one row that scrolls sideways: keep the lit link
  // in view, as the case studies' bar does.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !activeSection) return;
    const link = nav.querySelector<HTMLElement>(`a[href="#${activeSection}"]`);
    if (!link) return;
    const left = link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2;
    nav.scrollLeft = Math.max(0, left);
  }, [activeSection]);

  return (
    <nav
      ref={navRef}
      className="experience-nav"
      aria-label={t(lang).experience.sectionsLabel}
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className={`experience-nav-link ${activeSection === section.id ? 'active' : ''}`}
          aria-current={activeSection === section.id ? 'location' : undefined}
        >
          {t(lang).experience[section.key]}
        </a>
      ))}
    </nav>
  );
};

export default ExperienceNav;
