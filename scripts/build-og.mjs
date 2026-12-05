/**
 * Renders the link-preview images from their HTML sources:
 *
 *   scripts/og-card.html        → public/images/og-image.jpg
 *   scripts/og-case-study.html  → public/images/og/<slug>.jpg
 *
 *   npm run og
 *
 * Uses Microsoft Edge (or the browser in OG_BROWSER) in headless mode, then
 * sharp to save each card as a JPEG under 300 KB: WhatsApp drops larger
 * images and shows no preview at all.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EDGE =
  process.env.OG_BROWSER ??
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const MAX_BYTES = 300 * 1024;

/** The case studies with a card; each one's text is in og-case-study.html. */
const CASE_STUDIES = [
  'tmnt-mutants-unleashed',
  'dragons-legends-of-the-nine-realms',
  'spirit-luckys-big-adventure',
];

const cards = [
  { source: 'og-card.html', out: 'public/images/og-image.jpg' },
  ...CASE_STUDIES.map((slug) => ({
    source: `og-case-study.html?game=${slug}`,
    out: `public/images/og/${slug}.jpg`,
  })),
];

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-cards-'));

for (const { source, out } of cards) {
  const [file, query = ''] = source.split('?');
  const url = `${pathToFileURL(path.join(ROOT, 'scripts', file)).href}${query ? `?${query}` : ''}`;
  const png = path.join(tmp, 'card.png');
  execFileSync(
    EDGE,
    [
      '--headless=new',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      // The cards load the site's font files from node_modules.
      '--allow-file-access-from-files',
      '--hide-scrollbars',
      '--window-size=1200,630',
      '--force-device-scale-factor=1',
      '--virtual-time-budget=5000',
      `--screenshot=${png}`,
      url,
    ],
    { stdio: 'ignore' },
  );

  // The highest quality that stays under the limit.
  let jpeg;
  for (let quality = 88; quality >= 60; quality -= 4) {
    jpeg = await sharp(png).jpeg({ quality, mozjpeg: true }).toBuffer();
    if (jpeg.length <= MAX_BYTES) break;
  }
  if (jpeg.length > MAX_BYTES) {
    throw new Error(`${out} is ${jpeg.length} bytes, over ${MAX_BYTES}`);
  }
  fs.writeFileSync(path.join(ROOT, out), jpeg);
  console.log(`${out}  ${Math.round(jpeg.length / 1024)} KB`);
}

fs.rmSync(tmp, { recursive: true, force: true });
