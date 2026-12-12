// Builds /llms.txt: a short plain-text guide for AI tools (https://llmstxt.org), answering
// "what does this business do?" and "where are the details?". Written to dist/ at build time
// (vite.config.ts) from the same content the admin edits, so it never needs updating by hand.
// Prices are deliberately left out: the file points to the pages where current prices live.
import type { ProductEntry, SiteContent } from './schema.ts';

const SOCIAL_LABELS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };

export function buildLlmsTxt(site: SiteContent, products: ProductEntry[], siteUrl: string): string {
  const c = site.contact;
  const url = (path: string) => `${siteUrl}${path}`;
  const productNames = products.filter((p) => !p.hidden).map((p) => p.name.toLowerCase());
  const productList =
    productNames.length > 1 ? `${productNames.slice(0, -1).join(', ')} and ${productNames.at(-1)}` : productNames[0];
  const social = Object.entries(site.social ?? {}).filter(([, link]) => link);

  return `# Grone Global Ltd

> Grone Global Ltd is a paint manufacturer and general contractor based in ${c.city}, ${c.state} State, Nigeria. Its Grone Global Paints division makes ${productList} in 4-litre and 20-litre buckets in its own factory, supplies them in bulk across Nigeria and provides professional painting. Its General Contracting & Procurement division builds and renovates, supplies Nigerian building materials, and sources goods from China and overseas, delivered to the customer's door or project site.

Grone Global works with real estate developers, building contractors, distributors and homeowners. Orders and quotes are handled on WhatsApp and phone; nothing is paid on the website.

## Paint products, prices and ordering

- [Order paint online](${url('/order-paint/')}): Choose the paint type, colour or putty grade, 4L or 20L bucket and quantity, and see the current price for each. The finished order is sent to Grone Global on WhatsApp, and the team confirms stock and payment details there.
- [Paint catalogue, coverage estimator and quotes](${url('/')}): Every paint finish with its coverage, drying time and current 4L and 20L prices, a calculator for how many buckets a job needs, and a bulk quote request form.

Prices change, so always use these pages for current prices rather than any figure quoted elsewhere.

## Services

- [Paint and contracting services](${url('/services/')}): Factory paint production and custom colour tinting, screeding and putty production, contract painting and surface preparation for estates, offices and homes, and paint and putty production tutorials.
- [General contracting and procurement](${url('/contracting/')}): International procurement from China and overseas (electric cars, e-bikes and scooters, industrial and solar equipment, everyday gadgets) with on-the-ground inspection, shipping, Nigerian customs clearing and delivery; local procurement of Nigerian building materials; turnkey building construction, civil works and road infrastructure, and renovations.

## Payment options

- Bulk and project buyers can apply for a 50% / 30% / 20% installment plan: a deposit, a mid-project payment and a final payment before delivery or completion. Apply from the "Installment Payment Plan" link on any page of [the website](${url('/')}).
- Orders of 100 or more buckets, and real estate developers, can ask for custom volume pricing through the [quote form](${url('/')}) or on WhatsApp.

## Company

- [About Grone Global Ltd](${url('/about/')}): Who the company is, its paint factory in ${c.city}, and how its paint and contracting divisions work together.

## Contact

- Address: ${c.streetAddress}, ${c.city}, ${c.state} State, Nigeria
- Phone: ${c.phoneDisplay}
- WhatsApp: +${c.whatsappNumber} (chat link: ${c.whatsappLink})
- Email: ${c.email}
- Opening hours: ${c.hours}
- Website: ${url('/')}
${social.map(([name, link]) => `- ${SOCIAL_LABELS[name] ?? name}: ${link}`).join('\n')}${social.length ? '\n' : ''}`;
}
