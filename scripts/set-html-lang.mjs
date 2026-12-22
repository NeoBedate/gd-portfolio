/**
 * Runs after `next build`. Both languages share one root layout, so every
 * exported page says `<html lang="en">`; this marks the Spanish ones as
 * Spanish for crawlers and screen readers that read the HTML as served.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SPANISH_DIR = join(process.cwd(), 'out', 'es');

const pages = readdirSync(SPANISH_DIR, { recursive: true }).filter((file) =>
  file.endsWith('.html'),
);
if (pages.length === 0) throw new Error(`No pages found in ${SPANISH_DIR}`);

for (const page of pages) {
  const file = join(SPANISH_DIR, page);
  const html = readFileSync(file, 'utf8');
  if (!html.includes('<html lang="en"')) {
    throw new Error(`No <html lang="en"> to replace in ${file}`);
  }
  writeFileSync(file, html.replace('<html lang="en"', '<html lang="es"'));
}

console.log(`Marked ${pages.length} Spanish pages as lang="es".`);
