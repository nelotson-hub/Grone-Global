import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, type Plugin} from 'vite';
import {PAGES, SITE_URL} from './src/data/pages';
import {validateContent, phoneTel, type ProductEntry, type SiteContent} from './src/content/schema';
import {buildLlmsTxt} from './src/content/llms';

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const readContent = () => {
  const read = (f: string) => JSON.parse(fs.readFileSync(path.resolve(__dirname, 'src/content', f), 'utf8'));
  return {site: read('site.json') as SiteContent, products: read('products.json').products as ProductEntry[]};
};

// Admin-edited content (src/content) is checked before every build: a bad edit stops the build, so the live
// site keeps its last good version. It also fills in the parts of the HTML that live outside React.
function contentFiles(): Plugin {
  return {
    name: 'grone-content',
    apply: (_config, env) => !env.isSsrBuild,
    buildStart() {
      const {site, products} = readContent();
      const errors = validateContent(site, products);
      if (errors.length) this.error(`Content check failed (fix it at /admin):\n- ${errors.join('\n- ')}`);
    },
    transformIndexHtml(html) {
      const {site, products} = readContent();
      const c = site.contact;
      const prices = products.filter((p) => !p.hidden).flatMap((p) => [p.price4L, p.price20L]);
      const naira = (n: number) => '₦' + n.toLocaleString('en-NG');
      const sameAs = Object.values(site.social ?? {}).filter(Boolean);
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#business`,
        name: 'Grone Global Ltd',
        alternateName: 'Grone Global Paints',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description: `Paint manufacturer in ${c.city}, Nigeria: ${products.filter((p) => !p.hidden).map((p) => p.name.toLowerCase()).join(', ')} in 4L and 20L buckets, nationwide bulk supply and professional painting. Also general contracting and international procurement.`,
        telephone: phoneTel(c.phoneDisplay),
        email: c.email,
        priceRange: `${naira(Math.min(...prices))} – ${naira(Math.max(...prices))}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: c.streetAddress,
          addressLocality: c.city,
          addressRegion: c.state,
          addressCountry: 'NG',
        },
        areaServed: 'NG',
        ...(sameAs.length ? {sameAs} : {}),
      };
      // Escape "<" so admin text can never close the script tag early.
      const json = JSON.stringify(schema, null, 2).replace(/</g, '\\u003c');
      return html.replace('<!--business-schema-->', `<script type="application/ld+json">\n${json}\n    </script>`);
    },
    closeBundle() {
      const file = path.resolve(__dirname, 'dist', '404.html');
      if (!fs.existsSync(file)) return; // dev server
      const c = readContent().site.contact;
      fs.writeFileSync(
        file,
        fs
          .readFileSync(file, 'utf8')
          .replaceAll('%WHATSAPP_LINK%', esc(c.whatsappLink))
          .replaceAll('%PHONE_TEL%', esc(phoneTel(c.phoneDisplay)))
          .replaceAll('%PHONE_DISPLAY%', esc(c.phoneDisplay)),
      );
    },
  };
}

// After the build, give every page in src/data/pages.ts its own index.html (with its own title,
// description and canonical, so search engines see them without running JavaScript) and write sitemap.xml.
function pageFiles(): Plugin {
  return {
    name: 'grone-page-files',
    apply: (_config, env) => env.command === 'build' && !env.isSsrBuild,
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist');
      const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
      const today = new Date().toISOString().slice(0, 10);
      for (const page of PAGES) {
        const url = SITE_URL + page.path;
        const title = esc(page.title);
        const desc = esc(page.description);
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`);
        const dir = path.join(dist, page.path);
        fs.mkdirSync(dir, {recursive: true});
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      }
      const {site, products} = readContent();
      fs.writeFileSync(path.join(dist, 'llms.txt'), buildLlmsTxt(site, products, SITE_URL));
      // shortcut: lastmod is the build date for every page, upgrade to per-page dates if pages start changing separately
      const urls = PAGES.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [contentFiles(), react(), tailwindcss(), pageFiles()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
