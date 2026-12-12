# Website design & launch checklist

Every client site goes through all three parts before it counts as a successful project.
Each item says how to check it. Items marked **(GG)** are mistakes we actually found on Grone Global. Check those twice.

- **Part A: Design & build.** Done before anything goes online.
- **Part B: Launch.** Done on the day it goes live, on the real domain.
- **Part C: First 2 weeks after launch.** The project isn't finished until this part passes too.

---

## Part A: Design & build

### A1. Brief and real content
- [ ] The client has signed off on: business name, services, products, prices, address, phone, WhatsApp, email and opening hours. Write them in one "facts sheet" and copy from it everywhere.
- [ ] **(GG) No AI-invented content.** Delete or confirm every statistic, testimonial, award, year, staff name and "98.4% on-time" type claim that a builder tool (AI Studio, templates) made up.
- [ ] **(GG) No placeholder business details.** Search the code for `YOUR_`, `lorem`, `example.com`, `TODO`, `0123456789`, `Plot 14B` and fake addresses.
- [ ] **(GG) No fake payment details.** The bank account, payment and receipt steps are real and tested, or removed. A demo checkout must never go live.
- [ ] Legal pages (Terms, Privacy) describe what the site actually does: how orders, payments and data really work.
- [ ] Email address is on a domain the client controls and receives mail at. Send it a test message.

### A2. Design
- [ ] One clear goal per page (order, call, WhatsApp, quote), and the button for it is visible without scrolling on a phone.
- [ ] Brand colours, logo and fonts are consistent on every page, including the 404 page and admin panel.
- [ ] Header and footer show phone, WhatsApp, address and the main pages on every page.
- [ ] Real photos of the business wherever possible. Stock or AI images are labelled for the client to replace.
- [ ] Text readable on a phone (body ≥ 14px), buttons easy to tap (~40px), nothing wider than the screen at 375px.
- [ ] Every image has meaningful `alt` text. Headings go in order (one `<h1>` per page).

### A3. Pages and structure (SEO)
- [ ] **(GG) Every page has its own web address** (`/about/`, `/services/`…), not one address with screens swapped by JavaScript.
- [ ] **(GG) The page HTML contains the real content**, not an empty `<div id="root">`. Use *View source* (not Inspect): the H1, H2s, text and images with `alt` must be there. React/Vite sites need prerendering at build time. Free SEO audits and many crawlers don't run JavaScript.
- [ ] Each page has a unique `<title>` (45–61 characters, service + city) and meta description (120–151 characters). Put a length check in the build so edits can't drift over.
- [ ] **(GG) Page headings use the words customers search for** ("Paint manufacturer in Port Harcourt"), not slogans.
- [ ] Main menu and footer use real `<a href>` links between pages.
- [ ] `canonical` tag on every page, pointing at the https, non-www address.
- [ ] Share preview: `og:title`, `og:description`, `og:image` (1200×630) and `og:url` on every page. Test by pasting the link into WhatsApp.
- [ ] Favicon and apple-touch-icon made from the logo (PNG), not a photo.

### A4. Forms, orders and contact
- [ ] **(GG) Every form is tested end to end.** Submit each one and confirm the message lands in the client's inbox or WhatsApp. "It shows a success message" is not proof.
- [ ] Form keys (Web3Forms etc.) are the client's live keys, registered to the client's email.
- [ ] WhatsApp links use the client's number; prefilled-message links use `wa.me/<number>?text=` (business short links can't carry text).
- [ ] `tel:` links have the full international number.
- [ ] Fees and prices shown (delivery, products) are confirmed by the client, or not shown at all.

### A5. Speed
- [ ] Photos are WebP, no wider than displayed (hero ≤ 1600px, logos ≤ 256px). **(GG)** A 56 KB logo shown at 40px is a mistake.
- [ ] Hero video compressed (under about 2 MB), muted, plays inline, with a poster image.
- [ ] Images below the first screen use `loading="lazy"`; every image has `width`/`height` or a fixed-size box.
- [ ] Fonts don't block the first paint. Delete unused images and scripts. **(GG)** 14 MB of unused AI Studio images were left in the project.

### A6. Admin / CMS (if the client edits content)
- [ ] Client-editable content (prices, products, contact, social links, homepage text, photos) lives in data files the admin edits, not hard-coded in components.
- [ ] Contact details are read from one place only, including in the Google business details (schema) and 404 page.
- [ ] **(GG) A bad admin edit fails the build** (₦0 price, empty name, broken phone), so the live site keeps its last good version. There's a test for this.
- [ ] Admin settings list **every** field in each content file. A missing field is wiped on the next save.
- [ ] Uploaded photos are converted to WebP and resized automatically.
- [ ] `/admin/` is blocked in `robots.txt` and marked `noindex`.
- [ ] Admin guide written for the client: how to log in, what they can change, what to do if a change doesn't appear.

### A7. Code and repository
- [ ] `npm run build` and the type check pass with no errors. Self-check scripts pass.
- [ ] No secrets in the repository (API keys, passwords, `.env`).
- [ ] Code is on GitHub on `main`; a build workflow produces the deployable branch (`production-build`).
- [ ] **(GG) No stray branches** another tool created (e.g. `claude/…`) that hosting could deploy by mistake.

---

## Part B: Launch day (on the real domain)

### B1. Hosting and addresses
- [ ] SSL active (hPanel → Security → SSL).
- [ ] `http://`, `www.` and `http://www.` all go **301** to `https://domain`. Test all four with `curl -I`.
- [ ] A mistyped address (`/does-not-exist`) returns a real **404** with the friendly page, not the homepage.
- [ ] `/about` without the slash forwards to `/about/`.
- [ ] **(GG) Pages send `Cache-Control: no-cache`**, so visitors and admin edits see updates straight away. Images and code keep long caching.
- [ ] Caching/CDN and compression are on: `curl -I` a JS file shows `Cache-Control` and `br`/`gzip`.

### B2. Publishing
- [ ] Hostinger Git is connected to the **right branch** (`production-build`, never `main` or a stray branch). Back up `public_html` before the first Git deploy.
- [ ] **(GG) Auto-publish is tested once:** push a tiny change and confirm it's live within ~5 minutes.
- [ ] No leftover upload zips or backup files in `public_html`.
- [ ] After deploying, open the live site on a phone and a laptop and click every page, button and form once.
- [ ] No errors in the browser console on the live site.

### B3. Search engine files
- [ ] `/robots.txt` is live: `Allow: /`, blocks `/admin/`, lists the sitemap. **Never** `Disallow: /`.
- [ ] `/sitemap.xml` is live, lists every page with `lastmod`, and is returned as XML, not the homepage.
- [ ] Schema (JSON-LD) in the page head: `LocalBusiness` (or a closer type) with the real address, phone, email, hours, logo and social links. Use `Organization` only until the address is confirmed.
- [ ] Schema passes the **Rich Results Test** (search.google.com/test/rich-results).
- [ ] `/llms.txt` is live: business name, a plain one-paragraph summary (what you do, who for, where), then sections linking the pages that answer customers' questions (products and prices, services, payment options, about, contact). Point to pages for prices; don't copy prices into the file. Generate it from the site's content so it can't go stale.

### B4. Google accounts (decide the owner account first)
- [ ] **(GG) One Google account owns everything** for the client: Search Console, Tag Manager, Analytics and Business Profile. Write down which account it is.
- [ ] **Search Console:** add the **Domain** property, verify by DNS, and submit `sitemap.xml`. Status shows *Success* with the right page count.
- [ ] **Search Console → URL inspection:** request indexing for the homepage and every main page.
- [ ] **(GG) Tag Manager:** the container ID on the site is the one in the client's own account, and it's **published**. Open tagmanager.google.com and confirm you can see it.
- [ ] **Google Analytics 4:** the Google tag fires on all pages; under *Enhanced measurement*, **Page changes based on browser history events** is on. Don't also add a History Change trigger, or page views are counted twice.
- [ ] Test it: open the site, click 2 pages, and check GA4 → Realtime shows the views with the right page titles.

### B5. Google Business Profile
- [ ] **(GG) Check for an existing profile before creating one.** Duplicates get suspended.
- [ ] Profile is **verified**.
- [ ] Website field: the live site's address.
- [ ] Primary category is specific ("Paint Manufacturer", not "Manufacturer"), with secondary categories added.
- [ ] Phone, WhatsApp chat link and opening hours match the website exactly.
- [ ] **(GG) Street address and map pin set**, if customers can visit. The pin is placed on the real building; Google won't save an address it can't find without a pin. Re-verification may need a video of the sign and premises.
- [ ] Name, address and phone are written the same way on the website, schema and Business Profile.

---

## Part C: First 2 weeks after launch

- [ ] **Day 1–3:** Search Console → URL inspection shows each page **on Google** with the **new** title.
- [ ] **Week 1:** Search Console → Indexing → Pages: every page indexed. Fix whatever reason Google gives for any that aren't.
- [ ] **Week 1:** PageSpeed Insights (pagespeed.web.dev) on the homepage and one inner page, mobile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- [ ] **Week 1:** search the business name on Google from a phone **not** signed in to the client's account. The site and Business Profile both appear.
- [ ] **Week 1:** client logs in to the admin with their own token and makes one test save; it goes live by itself.
- [ ] **Week 2:** Business Profile has 5–10 real photos and the first reviews requested from real customers.
- [ ] **Week 2:** GA4 shows real visits and WhatsApp/call clicks. Set those up as key events if the client wants to track enquiries.
- [ ] Hand over: logins list (which Google account, GitHub, Hostinger, token expiry date), admin guide and this completed checklist.

**A project counts as successful when Parts A and B are fully ticked and Part C is ticked by the end of week 2.**
