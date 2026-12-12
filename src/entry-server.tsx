// Build-time render: turns each page into real HTML (headings, text, images) so crawlers and
// SEO tools that don't run JavaScript see the content. Used by scripts/prerender.mjs only.
import { renderToString } from 'react-dom/server';
import App from './App.tsx';

export { PAGES } from './data/pages.ts';

export function render(path: string): string {
  return renderToString(<App path={path} />);
}
