# Lorraine's House Cleaning — website + installable phone app

A from-scratch, no-build-step static website (plain HTML/CSS/JS) for
**Lorraine's House Cleaning**, San Antonio, TX. Host it free on GitHub Pages,
point your own domain at it, and visitors can install it to their phone home
screen as an app that opens **full-screen with no browser tabs** (a PWA).

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Home page — services, how booking works, FAQ, local SEO + schema |
| `services.html` | Every service + add-ons |
| `about.html` | Lorraine & Jake's story and values |
| `quote.html` | 60-second quote builder → opens a ready-to-send **text message** to 210-639-8695 (no server, no spam folder) |
| `manifest.webmanifest` | Makes it installable as an app (`display: standalone` = no browser tabs) |
| `sw.js` | Service worker — offline support, faster repeat visits |
| `` | App icons (192, 512, maskable, Apple touch) |
| `robots.txt`, `sitemap.xml` | Helps Google crawl and index every page |

SEO already built in: local title/description ("House Cleaning in San Antonio, TX"),
canonical URLs, Open Graph previews, `LocalBusiness` + `FAQPage` structured data,
semantic headings, fast static pages (a real Google ranking factor).

## 1) Put it on GitHub (free hosting)

1. Create a free account at github.com if you don't have one.
2. Create a new **public** repository, e.g. `lorraines-house-cleaning`.
3. Upload everything in this folder to the repo root
   (GitHub → **Add file → Upload files**, drag the whole folder contents in).
   Make sure `index.html` sits at the **root**, not in a subfolder. Do not add a `CNAME` file until the domain DNS is pointed at GitHub.
4. Repo **Settings → Pages** → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Wait a minute — your site is live at `https://<your-username>.github.io/lorraines-house-cleaning/`.

> Prefer the command line? `git init && git add . && git commit -m "Launch site" && git branch -M main && git remote add origin https://github.com/<you>/lorraines-house-cleaning.git && git push -u origin main`

## 2) Your own domain — and leaving GoDaddy

**Keep the same domain name** (`lorraineshousecleaning.com`). It already has
Google history; a brand-new domain would start from zero in search. "Moving
away from GoDaddy" means transferring the *registrar*, not changing the name.

1. Pick a cheaper registrar (Cloudflare Registrar sells at cost, Porkbun is
   also well-liked) and start a **domain transfer** there.
2. In GoDaddy: unlock the domain and get the **authorization/EPP code**;
   paste it into the new registrar. Transfers take a few days; the site keeps
   working meanwhile. Don't cancel anything at GoDaddy until the transfer completes.
3. At the new registrar's DNS settings, add these records (GitHub Pages):
   - `A` `@` → `185.199.108.153`
   - `A` `@` → `185.199.109.153`
   - `A` `@` → `185.199.110.153`
   - `A` `@` → `185.199.111.153`
   - `CNAME` `www` → `<your-username>.github.io`
   Remove any old `@`/`www` records pointing at GoDaddy. Keep MX records if
   you use email on this domain!
4. In GitHub repo **Settings → Pages → Custom domain**, enter
   `lorraineshousecleaning.com` and Save (the included `CNAME` file does this too).
5. When the DNS check passes, tick **Enforce HTTPS**. DNS can take up to 24h.

Until you're ready to switch DNS, the site works fine on the `github.io` address —
but the installable app and Google canonical URLs assume the custom domain, so
switch before promoting it.

## 3) Get found on Google (the part that actually brings customers)

The website alone isn't enough for local search — do these three, in order:

1. **Google Business Profile** (biggest factor for "house cleaning near me"):
   claim/verify at google.com/business. Category: *House cleaning service*.
   Same name, phone (210-639-8695), and website everywhere. Add photos,
   services, service area (San Antonio + surrounding), and hours.
   Ask happy clients for reviews and reply to every one.
2. **Google Search Console** (search.google.com/search-console): add the
   domain property, verify via the DNS TXT record it gives you, then submit
   `https://lorraineshousecleaning.com/sitemap.xml`. This tells Google the
   new site is live and lets you see what searches bring people in.
3. **Consistency**: make sure Facebook, Angi, Booksy, Yelp, etc. all show the
   same business name, phone, and website URL. Google trusts businesses whose
   details match everywhere.

## 4) The phone app

- **Android (Chrome):** visiting the site shows an "Install the app" button;
  one tap adds it to the home screen. It opens full-screen, no browser tabs,
  with an app-style bottom bar (Home / Services / Quote / Call).
- **iPhone (Safari):** Share button → **Add to Home Screen**. Same full-screen result.
- Long-pressing the icon offers shortcuts straight to *Get a free quote* and *Services*.
- Works offline for repeat visitors (service worker caches the pages).

Print a QR code linking to the site on invoices/flyers with
"Scan to book your next clean" — that's how the app gets onto clients' phones.

## Editing later

- **Phone numbers / text:** search the HTML files for `2106398695` / `210-639-8695`.
- **Colors:** top of `styles.css` (`--teal`, `--gold`, …).
- **After changing files:** bump `VERSION` in `sw.js` (e.g. `lhc-v2`) so
  installed apps pick up the update, then push/upload to GitHub.
- **Want form submissions by email too?** Add a free Formspree form later —
  the text-message flow needs no account and lands on your phone instantly,
  so it's the default.
