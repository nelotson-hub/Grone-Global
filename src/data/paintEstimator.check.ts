// Self-check for estimatePaint and the content validator: run with `node src/data/paintEstimator.check.ts`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { estimatePaint } from './paintEstimator.ts';
import { validateContent, productKey } from '../content/schema.ts';
import { PAGES, SITE_URL } from './pages.ts';
import { buildLlmsTxt } from '../content/llms.ts';

// 100 m2 at 10 m2/L (emulsion), 2 coats -> 20 L -> exactly one 20L bucket
assert.deepEqual(estimatePaint(100, 10, 2), { litres: 20, buckets20: 1, buckets4: 0 });
// 50 m2, 2 coats -> 10 L -> three 4L buckets (12 L)
assert.deepEqual(estimatePaint(50, 10, 2), { litres: 10, buckets20: 0, buckets4: 3 });
// 85 m2, 2 coats -> 17 L -> five 4L would cost more, so one 20L
assert.deepEqual(estimatePaint(85, 10, 2), { litres: 17, buckets20: 1, buckets4: 0 });
// 130 m2 at 13 m2/L (silk), 1 coat -> 10 L
assert.deepEqual(estimatePaint(130, 13, 1), { litres: 10, buckets20: 0, buckets4: 3 });
// zero area -> nothing
assert.deepEqual(estimatePaint(0, 14, 2), { litres: 0, buckets20: 0, buckets4: 0 });

// The real content files must pass
const read = (f: string) => JSON.parse(readFileSync(new URL(`../content/${f}`, import.meta.url), 'utf8'));
const site = read('site.json');
const { products } = read('products.json');
assert.deepEqual(validateContent(site, products), []);

// Bad edits are caught
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const bad = (s: object, p: any[]) => validateContent({ ...site, ...s }, p).length > 0;
assert.ok(bad({}, products.map((p: object) => ({ ...p, hidden: true }))), 'all products hidden');
assert.ok(bad({}, [{ ...products[0], price20L: 0 }]), 'zero price');
assert.ok(bad({}, [{ ...products[0], price4L: '3000' }]), 'price as text');
assert.ok(bad({}, [products[0], { ...products[1], name: products[0].name.toUpperCase() }]), 'duplicate name');
assert.ok(bad({}, [{ ...products[0], category: 'Roofing' }]), 'unknown category');
assert.ok(bad({ contact: { ...site.contact, whatsappNumber: '+234 814 765 0319' } }, products), 'WhatsApp with + and spaces');
assert.ok(bad({ contact: { ...site.contact, email: 'not-an-email' } }, products), 'bad email');
assert.ok(bad({ social: { instagram: 'instagram.com/grone' } }, products), 'social link without https');
assert.ok(bad({ photos: { ...site.photos, globalShippingDock: '' } }, products), 'photo removed');
assert.equal(productKey('Screeding & Putty'), 'screeding-putty');

// Search snippets: titles up to 61 characters, descriptions 120–151 (what SEO audits flag)
for (const p of PAGES) {
  assert.ok(p.title.length <= 61, `${p.path} title is ${p.title.length} characters`);
  assert.ok(p.description.length >= 120 && p.description.length <= 151, `${p.path} description is ${p.description.length} characters`);
}

// llms.txt: links every page, carries the real contact details, and never repeats prices
const llms = buildLlmsTxt(site, products, SITE_URL);
assert.ok(llms.startsWith('# Grone Global Ltd\n\n> '), 'llms.txt starts with name and summary');
for (const p of PAGES) assert.ok(llms.includes(`](${SITE_URL}${p.path})`), `llms.txt links ${p.path}`);
for (const v of [site.contact.phoneDisplay, site.contact.email, site.contact.hours]) assert.ok(llms.includes(v), `llms.txt has ${v}`);
assert.ok(!/₦|NGN|\d,\d{3}/.test(llms), 'llms.txt must not contain prices');
assert.ok(!buildLlmsTxt(site, products.map((p: object, i: number) => ({ ...p, hidden: i === 0 })), SITE_URL).includes(products[0].name.toLowerCase()), 'hidden products left out');

console.log('estimatePaint, content, page-tag and llms.txt checks: all passed');
