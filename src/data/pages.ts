// Every page that gets its own web address. Edit titles and descriptions here only:
// the app uses them when you click around, and the build bakes them into each page's HTML and the sitemap.
// No imports on purpose: vite.config.ts reads this file too.

export interface SitePage {
  path: string;
  view: 'home' | 'about' | 'services' | 'order';
  subdivision?: 'paints' | 'contracting'; // only for the two home pages
  title: string; // aim for 60 characters or fewer
  description: string; // aim for 160 characters or fewer
}

export const SITE_URL = 'https://gronegloballtd.com';

export const PAGES: SitePage[] = [
  {
    path: '/',
    view: 'home',
    subdivision: 'paints',
    title: 'Paint Manufacturer in Lagos, Nigeria | Grone Global Paints',
    description:
      'Factory-direct emulsion, silk, acrylic, oil paint and screeding putty in 4L and 20L buckets. Bulk supply across Nigeria, custom tinting and professional painting.',
  },
  {
    path: '/contracting/',
    view: 'home',
    subdivision: 'contracting',
    title: 'Procurement from China & Construction in Nigeria | Grone Global',
    description:
      'Electric cars, e-bikes, solar and industrial equipment sourced in China and delivered to your door, plus building construction and civil works across Nigeria.',
  },
  {
    path: '/about/',
    view: 'about',
    title: 'About Grone Global Ltd | Nigerian Paint & Construction Company',
    description:
      'Grone Global Ltd makes paint in its own Nigerian factory and runs a general contracting and international procurement division. Meet the company behind Grone Global Paints.',
  },
  {
    path: '/services/',
    view: 'services',
    title: 'Painting, Paint Supply & Construction Services | Grone Global',
    description:
      'Paint production and custom tinting, nationwide bulk paint supply, professional painting and screeding, building construction and international procurement in Nigeria.',
  },
  {
    path: '/order-paint/',
    view: 'order',
    title: 'Buy Paint Online in Nigeria: 4L & 20L Buckets | Grone Global',
    description:
      'Order emulsion, silk, acrylic, oil paint and screeding putty in 4L and 20L buckets straight from the factory. Prices from ₦3,000, with delivery across Nigeria.',
  },
];

export function findPage(view: string, subdivision: string): SitePage {
  return (
    PAGES.find((p) => p.view === view && (!p.subdivision || p.subdivision === subdivision)) ?? PAGES[0]
  );
}

// Unknown paths never reach the app (the server answers 404), so falling back to the homepage is safe.
export function pageForPath(pathname: string): SitePage {
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return PAGES.find((p) => p.path === withSlash) ?? PAGES[0];
}
