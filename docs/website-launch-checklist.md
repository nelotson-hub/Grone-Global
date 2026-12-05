# Website launch checklist

Every site must pass this before it is pushed live. Copy it into each project and tick it off.
Each check says how to test it. "Live" checks run on the real domain right after the first deploy.

## 1. Content is real
- [ ] No placeholders left: search the code for `YOUR_`, `lorem`, `TODO`, `example.com`, `placeholder`.
- [ ] Business name, address and phone (NAP) are the client's real details and match their Google Business Profile word for word.
- [ ] Email address is on the client's own domain and has been tested by sending a message to it.
- [ ] Prices, product names and opening hours are confirmed by the client in writing.
- [ ] Footer year, legal pages (Terms, Privacy) and company name are correct.

## 2. Everything a customer touches works
- [ ] Every form submits and the message arrives in the client's inbox or WhatsApp. Test each form once.
- [ ] Form keys (Web3Forms etc.) are the client's live keys, not test keys.
- [ ] Every WhatsApp link and phone link (`tel:`) opens the right number.
- [ ] Every button and menu link goes somewhere. No dead buttons.
- [ ] Order / booking flows tested end to end with test data.

## 3. HTTPS and one address
- [ ] SSL installed and active (hPanel → Security → SSL).
- [ ] Live: `http://domain` → 301 → `https://domain`.
- [ ] Live: `http://www.domain` and `https://www.domain` → 301 → `https://domain` (`.htaccess` rule).
- [ ] Test all four in a browser or with `curl -I`. Exactly one returns 200.

## 4. Mobile
- [ ] Open every page at 375px wide (phone). Nothing wider than the screen, no sideways scroll.
- [ ] Body text 14px or larger; nothing needs zooming.
- [ ] Buttons and links easy to tap (about 40px tall or more) and not crammed together.
- [ ] Menu opens, closes and every item works on a phone.

## 5. Speed (Core Web Vitals)
- [ ] PageSpeed Insights (pagespeed.web.dev) on the home page and one service page, mobile tab.
  Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- [ ] All photos are WebP and no wider than they are shown (hero ≤ 1600px, logos ≤ 256px).
- [ ] Images below the first screen have `loading="lazy"`; images have `width`/`height` or sit in a fixed-size box.
- [ ] Videos are compressed (hero video under about 2 MB) and start muted.
- [ ] Google Fonts load without blocking the page; no unused scripts, sliders or plugins.
- [ ] Caching/CDN on in hPanel. Live: `curl -I` on a JS file shows `Cache-Control` and compression (`br` or `gzip`).

## 6. Search engine files
- [ ] `/robots.txt` exists, says `Allow: /` and lists the sitemap. Never `Disallow: /` on a live site.
- [ ] `/sitemap.xml` lists every page that has its own address, each with `lastmod`. Update `lastmod` when a page changes.
- [ ] Live: both files return `text/plain` / `text/xml`, not the homepage HTML.
- [ ] Unknown address (e.g. `/does-not-exist`) returns a real 404 with a friendly page linking Home, Services and Contact.
- [ ] Old addresses from a previous site have 301 redirects in `.htaccess`.

## 7. Page tags
- [ ] Unique `<title>` (about 50–60 characters) naming the service and city.
- [ ] Meta description (about 150–160 characters) that says what the business sells and where.
- [ ] `<link rel="canonical">` pointing at the https, non-www address.
- [ ] Share preview: `og:title`, `og:description`, `og:image` (1200×630 JPG), `og:url`. Test by pasting the link in WhatsApp.
- [ ] Favicon and apple-touch-icon made from the logo (PNG), not a photo.
- [ ] One `<h1>` per page; `lang` set on `<html>`.
- [ ] Every image has meaningful `alt` text.

## 8. Schema markup
- [ ] JSON-LD in the home page `<head>`: `LocalBusiness` (or a closer type: `Hotel`, `Restaurant`, `Store`…) with the real NAP, logo, image, opening hours and social links.
- [ ] If the street address is not confirmed yet, use `Organization` and switch to `LocalBusiness` once it is.
- [ ] Passes the Rich Results Test (search.google.com/test/rich-results) with no errors.

## 9. Tracking
- [ ] Google Tag Manager snippet at the top of `<head>` and the `<noscript>` straight after `<body>`. No duplicate gtag/GTM tags.
- [ ] GA4 tag set up and the GTM container published. Check a visit shows in GA4 Realtime.
- [ ] Site added and verified in Google Search Console; sitemap submitted.

## 10. Release safety
- [ ] `npm run build` passes with no errors; the built site is checked in a local preview before upload.
- [ ] No errors in the browser console on the live site.
- [ ] Code pushed to GitHub, so there is a copy to roll back to.
- [ ] Hostinger auto-deploy is off unless the client asked for it.
- [ ] No secrets (API keys, passwords, `.env`) in the repository.
- [ ] After deploy: open the live site on a phone and a laptop and click through every page once.
