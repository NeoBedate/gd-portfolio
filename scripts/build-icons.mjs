/**
 * Renders the site's icons from scripts/icon-letters.html: my initials on a
 * lilac tile with rounded corners.
 *
 *   npm run icons
 *
 *   app/favicon.ico, app/icon.png       → browser tabs
 *   app/apple-icon.png                  → iPhone and iPad home screens
 *   public/web-app-manifest-*.png       → Android home screens (manifest.ts)
 *   public/images/complogo/freelance-*  → the Freelance job, on Experience and the CV
 *
 * Uses Microsoft Edge (or the browser in OG_BROWSER) in headless mode, like
 * build-og.mjs, then sharp for every size.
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

/** --color-highlight in app/styles/dark-mode.css. */
const LILAC = '#b27ece';
const MASTER = 1024;
/** How much of the tile's width the letters take. */
const LETTERS = 0.8;
/** Corner radius, as a share of the tile's side. */
const RADIUS = 0.06;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'icons-'));
const shot = path.join(tmp, 'letters.png');
execFileSync(
  EDGE,
  [
    '--headless=new',
    `--user-data-dir=${path.join(tmp, 'profile')}`,
    // The letters load the site's font file from node_modules.
    '--allow-file-access-from-files',
    '--hide-scrollbars',
    '--window-size=1400,1000',
    '--force-device-scale-factor=1',
    '--default-background-color=00000000',
    '--virtual-time-budget=5000',
    `--screenshot=${shot}`,
    pathToFileURL(path.join(ROOT, 'scripts/icon-letters.html')).href,
  ],
  { stdio: 'ignore' },
);

// Trimmed to the ink, so the letters sit in the exact middle of the tile.
const letters = await sharp(shot)
  .trim()
  .resize({ width: Math.round(MASTER * LETTERS) })
  .png()
  .toBuffer();

/** The full-size drawing. iOS rounds the corners itself, so its tile is square. */
const draw = (radius) =>
  sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${MASTER}" height="${MASTER}"><rect width="100%" height="100%" rx="${MASTER * radius}" fill="${LILAC}"/></svg>`,
    ),
  )
    .composite([{ input: letters }])
    .png()
    .toBuffer();

const rounded = await draw(RADIUS);
const square = await draw(0);

const png = (master, size) =>
  sharp(master).resize(size, size).ensureAlpha().png().toBuffer();

/** An .ico holding one PNG per size. */
async function ico(master, sizes) {
  const images = await Promise.all(sizes.map((size) => png(master, size)));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2); // an icon
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  images.forEach((image, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(sizes[index], entry);
    header.writeUInt8(sizes[index], entry + 1);
    header.writeUInt16LE(1, entry + 4); // colour planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });
  return Buffer.concat([header, ...images]);
}

const files = {
  'app/favicon.ico': await ico(rounded, [16, 32, 48]),
  'app/icon.png': await png(rounded, 192),
  'app/apple-icon.png': await png(square, 180),
  'public/web-app-manifest-192x192.png': await png(rounded, 192),
  'public/web-app-manifest-512x512.png': await png(rounded, 512),
  'public/images/complogo/freelance-complogo.webp': await sharp(rounded)
    .resize(512, 512)
    .webp({ lossless: true })
    .toBuffer(),
};

for (const [out, data] of Object.entries(files)) {
  fs.writeFileSync(path.join(ROOT, out), data);
  console.log(`${out}  ${(data.length / 1024).toFixed(1)} KB`);
}

fs.rmSync(tmp, { recursive: true, force: true });
