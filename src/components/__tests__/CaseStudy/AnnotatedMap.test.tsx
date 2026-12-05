import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import AnnotatedMap, { anchorOf } from '@/components/CaseStudy/AnnotatedMap';
import type { AnnotatedMap as MapData } from '@/content/en/projects';

const map: MapData = {
  image: '/map.webp',
  alt: 'A level from above.',
  caption: 'The level and its routes.',
  width: 1000,
  height: 500,
  annotations: [
    {
      kind: 'route',
      label: 'First mission',
      points: [
        [0.1, 0.2],
        [0.5, 0.5],
      ],
    },
    {
      kind: 'arena',
      label: 'Boss arena',
      points: [
        [0.4, 0.4],
        [0.6, 0.4],
        [0.5, 0.7],
      ],
    },
    { kind: 'secret', label: 'Graffiti', points: [[0.9, 0.1]] },
  ],
};

describe('AnnotatedMap', () => {
  it('shows the image, its caption and a numbered key', () => {
    render(<AnnotatedMap map={map} />);

    expect(screen.getByAltText('A level from above.')).toBeInTheDocument();
    expect(screen.getByText('The level and its routes.')).toBeInTheDocument();
    const key = screen.getByRole('list', { name: 'Map key' });
    const items = within(key).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual([
      '1First mission',
      '2Boss arena',
      '3Graffiti',
    ]);
  });

  it('draws routes and areas, and puts each number on its mark', () => {
    const { container } = render(<AnnotatedMap map={map} />);

    const frame = container.querySelector<HTMLElement>('.annotated-map-frame');
    expect(frame?.style.aspectRatio).toBe('1000 / 500');
    expect(
      container.querySelector('.annotated-map-route')?.getAttribute('points'),
    ).toBe('100,100 500,250');
    expect(container.querySelector('.annotated-map-arena')).not.toBeNull();
    // The drawing is described by the key, so screen readers skip it.
    expect(container.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );

    const badges = frame?.querySelectorAll<HTMLElement>('.annotated-map-badge');
    expect(badges).toHaveLength(3);
    expect(badges?.[0].style.left).toBe('10%');
    expect(badges?.[0].style.top).toBe('20%');
    expect(badges?.[2].className).toContain('annotated-map-badge--secret');
  });

  it('numbers an area at its centre and a route at its start', () => {
    expect(anchorOf(map.annotations[0])).toEqual([0.1, 0.2]);
    const [x, y] = anchorOf(map.annotations[1]);
    expect(x).toBeCloseTo(0.5);
    expect(y).toBeCloseTo(0.5);
  });
});
