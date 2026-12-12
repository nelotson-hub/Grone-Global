// Shapes of the admin-editable content (edited at /admin, stored in src/content/*.json) and the
// check that runs before every build: a bad edit fails the build, so the live site keeps the last good version.
// No imports on purpose: vite.config.ts and the node self-check use this file too.

export const PRODUCT_CATEGORIES = ['Interior Finishes', 'Exterior & Weather', 'Surface Prep'] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface ProductEntry {
  name: string;
  category: ProductCategory;
  hidden?: boolean;
  price4L: number;
  price20L: number;
  subtitle: string;
  shortNote: string;
  description: string;
  coveragePerLitre: string;
  estimatorCoverageM2PerLitre: number;
  dryingTime: string;
  sheenLevel: string;
  scrubResistance: string;
  applicationAreas: string;
}

export interface SiteContent {
  contact: {
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappLink: string;
    email: string;
    streetAddress: string;
    city: string;
    state: string;
    hours: string;
  };
  social: { instagram?: string; facebook?: string; tiktok?: string };
  hero: { eyebrow: string; headline: string; subheadline: string };
  lineup: { photo: string; photoAlt: string; eyebrow: string; heading: string; text: string; points: string[] };
  services: { eyebrow: string; heading: string; cards: { title: string; body: string }[] };
  photos: Record<string, string>;
}

// "+234 814 765 0319" or "0814 765 0319" -> "+2348147650319"
export function phoneTel(display: string): string {
  const digits = display.replace(/\D/g, '');
  return '+' + (digits.startsWith('0') ? '234' + digits.slice(1) : digits);
}

export const productKey = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function validateContent(site: SiteContent, products: ProductEntry[]): string[] {
  const errors: string[] = [];
  const text = (v: unknown, label: string) => {
    if (typeof v !== 'string' || !v.trim()) errors.push(`${label} is empty`);
  };
  const c = site?.contact;
  if (!c) return ['Contact details are missing'];
  text(c.phoneDisplay, 'Phone number');
  if (!/^\d{8,15}$/.test(String(c.whatsappNumber))) errors.push('WhatsApp number must be 8–15 digits, no + or spaces');
  if (!/^https:\/\/wa\.me\//.test(String(c.whatsappLink))) errors.push('WhatsApp link must start with https://wa.me/');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(c.email))) errors.push('Email address is not valid');
  text(c.streetAddress, 'Street address');
  text(c.city, 'City');
  text(c.state, 'State');
  text(c.hours, 'Opening hours');
  for (const [k, v] of Object.entries(site.social ?? {})) {
    if (v && !/^https:\/\//.test(v)) errors.push(`${k} link must start with https://`);
  }
  text(site.hero?.headline, 'Homepage headline');
  text(site.lineup?.photo, 'Bucket section photo');
  for (const [k, v] of Object.entries(site.photos ?? {})) text(v, `Photo "${k}"`);
  if ((site.services?.cards?.length ?? 0) !== 3) errors.push('Services must have exactly 3 cards');

  const visible = (products ?? []).filter((p) => !p.hidden);
  if (!visible.length) errors.push('At least one product must be visible');
  const keys = new Set<string>();
  for (const p of products ?? []) {
    const label = `Product "${p?.name ?? '?'}"`;
    if (!productKey(String(p?.name ?? ''))) errors.push(`${label}: name is empty`);
    if (keys.has(productKey(p.name))) errors.push(`${label}: two products have the same name`);
    keys.add(productKey(p.name));
    if (!PRODUCT_CATEGORIES.includes(p.category)) errors.push(`${label}: unknown category`);
    for (const f of ['price4L', 'price20L', 'estimatorCoverageM2PerLitre'] as const) {
      if (typeof p[f] !== 'number' || !(p[f] > 0)) errors.push(`${label}: ${f} must be a number above 0`);
    }
  }
  return errors;
}
