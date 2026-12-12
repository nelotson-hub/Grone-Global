// After `vite build`, fill each page's empty <div id="root"></div> with its server-rendered HTML.
// The browser then replaces it with the live React app (src/main.tsx), so behaviour is unchanged.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, PAGES } from '../dist-ssr/entry-server.js';

const EMPTY_ROOT = '<div id="root"></div>';

for (const page of PAGES) {
  const file = join('dist', page.path, 'index.html');
  const html = readFileSync(file, 'utf8');
  if (!html.includes(EMPTY_ROOT)) throw new Error(`${file}: empty root not found (already prerendered?)`);
  const body = render(page.path);
  if (!/<h1[\s>]/.test(body)) throw new Error(`${page.path}: rendered HTML has no <h1>`);
  writeFileSync(file, html.replace(EMPTY_ROOT, `<div id="root">${body}</div>`));
  console.log(`prerendered ${page.path} (${Math.round(body.length / 1024)} KB)`);
}
