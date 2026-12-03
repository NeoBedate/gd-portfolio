'use client';

import { useCallback, useEffect, useState } from 'react';

import { MoonIcon, SunIcon } from '@/components/Icons';
import { t } from '@/data/i18n/ui';
import { useLang } from '@/hooks/useLang';

export default function ThemeToggle() {
  const text = t(useLang()).theme;
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      setIsDark(stored === 'dark');
    } else {
      setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  // The bar and the phone menu each have a switch; whichever is used, the
  // other follows the page's theme instead of keeping a stale icon.
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      const theme = root.getAttribute('data-theme');
      if (theme === 'dark' || theme === 'light') setIsDark(theme === 'dark');
    });
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isDark === null) return;
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light',
    );
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggle = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  if (isDark === null) {
    return <div className="theme-toggle-placeholder" />;
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={isDark ? text.toLight : text.toDark}
      title={isDark ? text.toLight : text.toDark}
    >
      <span className="theme-toggle-icon">
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}
