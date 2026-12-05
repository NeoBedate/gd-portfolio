import fs from 'node:fs';
import path from 'node:path';

import { act, fireEvent, render, screen } from '@testing-library/react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  type MockInstance,
  vi,
} from 'vitest';

import { heroSizzle } from '@/content/en/home';

import Hero from '../../Template/Hero';
import HeroSizzle from '../../Template/HeroSizzle';

type ObserverCallback = (entries: { isIntersecting: boolean }[]) => void;

describe('HeroSizzle', () => {
  let observerCallback: ObserverCallback | undefined;
  let reducedMotion = false;
  let play: MockInstance<HTMLMediaElement['play']>;
  let pause: MockInstance<HTMLMediaElement['pause']>;

  beforeEach(() => {
    observerCallback = undefined;
    reducedMotion = false;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: ObserverCallback) {
          observerCallback = callback;
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
    // jsdom has no media playback: fake it, firing the events React listens to.
    play = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockImplementation(function (this: HTMLMediaElement) {
        Object.defineProperty(this, 'paused', {
          value: false,
          configurable: true,
        });
        this.dispatchEvent(new Event('play'));
        return Promise.resolve();
      });
    pause = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(function (this: HTMLMediaElement) {
        Object.defineProperty(this, 'paused', {
          value: true,
          configurable: true,
        });
        this.dispatchEvent(new Event('pause'));
      });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const renderSizzle = () =>
    render(<HeroSizzle src="/loop.mp4" poster="/loop-poster.webp" lang="en" />);
  const onScreen = (isIntersecting: boolean) =>
    act(() => observerCallback?.([{ isIntersecting }]));

  it('is a muted loop that loads nothing up front, hidden from screen readers', () => {
    const { container } = renderSizzle();
    const video = container.querySelector('video') as HTMLVideoElement;

    expect(video.muted).toBe(true);
    expect(video).toHaveAttribute('loop');
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('preload', 'none');
    expect(video).toHaveAttribute('poster', '/loop-poster.webp');
    expect(video.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('plays only while the hero is on screen', () => {
    renderSizzle();

    onScreen(true);
    expect(play).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole('button', { name: 'Pause the background video' }),
    ).toBeInTheDocument();

    onScreen(false);
    expect(pause).toHaveBeenCalled();
  });

  it('stays paused once the visitor pauses it, even when scrolled back', () => {
    renderSizzle();
    onScreen(true);

    fireEvent.click(
      screen.getByRole('button', { name: 'Pause the background video' }),
    );
    onScreen(false);
    onScreen(true);

    expect(play).toHaveBeenCalledTimes(1);
    fireEvent.click(
      screen.getByRole('button', { name: 'Play the background video' }),
    );
    expect(play).toHaveBeenCalledTimes(2);
  });

  it('keeps the poster for visitors who ask for reduced motion', () => {
    reducedMotion = true;
    renderSizzle();

    onScreen(true);
    expect(play).not.toHaveBeenCalled();
    expect(
      screen.getByRole('button', { name: 'Play the background video' }),
    ).toBeInTheDocument();
  });

  it('sits behind the hero, with its button last and labelled in Spanish', () => {
    const { container } = render(<Hero lang="es" />);

    const buttons = container.querySelectorAll('.hero a, .hero button');
    expect(buttons[buttons.length - 1]).toHaveAccessibleName(
      'Reproducir el vídeo de fondo',
    );
    expect(container.querySelector('.hero video')).toHaveAttribute(
      'src',
      heroSizzle.src,
    );
  });

  it('ships a loop under 2 MB, with its poster', () => {
    const file = (src: string) => path.join(process.cwd(), 'public', src);

    expect(fs.statSync(file(heroSizzle.src)).size).toBeLessThan(2_000_000);
    expect(fs.existsSync(file(heroSizzle.poster))).toBe(true);
  });
});
