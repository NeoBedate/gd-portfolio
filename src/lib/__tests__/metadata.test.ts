import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { createPageMetadata, SHARE_IMAGE } from '@/lib/metadata';

describe('the site-wide link-preview image', () => {
  it('is on every page that has no image of its own, in both languages', () => {
    for (const lang of ['en', 'es'] as const) {
      const { openGraph } = createPageMetadata({
        title: 'About',
        description: 'About me.',
        path: '/about/',
        lang,
      });
      expect(openGraph?.images).toEqual([SHARE_IMAGE]);
    }
  });

  it('exists, at 1200 × 630, small enough for WhatsApp', () => {
    expect(SHARE_IMAGE).toMatchObject({ width: 1200, height: 630 });
    const file = path.join(process.cwd(), 'public', SHARE_IMAGE.url);
    expect(fs.existsSync(file), file).toBe(true);
    expect(fs.statSync(file).size, file).toBeLessThan(300 * 1024);
  });
});
