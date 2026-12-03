'use client';

import { useEffect } from 'react';

/**
 * Stops the page scrolling behind an open menu, and puts it back where it
 * was on close. Pinning the body with `position: fixed` is the version that
 * holds on iOS Safari, where `overflow: hidden` on the body does not.
 */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const scrollY = window.scrollY;
    const { body } = document;

    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';

    return () => {
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      window.scrollTo(0, scrollY);
    };
  }, [locked]);
}
