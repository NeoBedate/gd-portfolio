import type { MetadataRoute } from 'next';

import { AUTHOR_NAME, SITE_NAME } from '@/lib/utils';

export const dynamic = 'force-static';

/** The name and icons a phone uses when the site is added to its home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: AUTHOR_NAME.split(' ')[0],
    start_url: '/',
    // A portfolio, not an app: it opens in the browser.
    display: 'browser',
    icons: [192, 512].map((size) => ({
      src: `/web-app-manifest-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
    })),
  };
}
