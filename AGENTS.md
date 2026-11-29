# DS Roofing Cumbria — agent brief

Open this folder: `/Users/lukevickers/Projects/ds-roofing-cumbria`

This is the only copy of the site. Edit the files here. Do not rebuild it in a chat preview, canvas, or a second folder.

## What it is

Static website for **DS Roofing Cumbria Ltd** (`https://dsroofingcumbria.co.uk`).

- Astro 5 + Tailwind CSS v4
- Builds to plain files in `dist/`
- Netlify hosts it. The free quote form is a Netlify Form named `quote`
- Preview: `npm run dev` then http://localhost:4321
- Build checked 26 Nov 2026: `npm run build` passed. It produced `/`, `/thank-you/` and `/sitemap.xml`

Node 20 or newer is required. This Mac has Node 22.17.0. `npm install` may warn that one dependency wants 22.19.0. That warning did not stop the build.

## Read these first

| File | What it is |
| --- | --- |
| `src/data/site.ts` | Every business fact. Phone, email, address, services, reviews, FAQs, areas, trust points. |
| `README.md` | How to run it, how to go live, and what is still missing from the client. |
| `src/styles/global.css` | Brand colours and type. Navy is slate. Yellow (`van`) is the van. Font is Fira Sans. |
| `netlify.toml` | Build command, publish folder, security headers, 301s from the old `.html` pages. |

## What exists

| URL | File | Status |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Built. This is the page to review. |
| `/thank-you/` | `src/pages/thank-you.astro` | Built. Shown after the quote form is sent. |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Built. |

Homepage sections, in order: hero, trust bar, services, why choose us, before and after, reviews, areas, FAQs, quote form.

Shared pieces: `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `Footer.astro`, `MobileCallBar.astro`, `QuoteForm.astro`, `Icon.astro`, `ImageSlot.astro`.

## Do not build these yet

Luke wants to review the homepage first. These links are on the page on purpose and currently go nowhere. Do not create them unless he asks:

- `/about/`
- `/new-roofs/`, `/slate-roofing/`, `/tiled-roofing/`, `/flat-roofs/`, `/roof-repairs/`, `/roofline/`
- `/areas-covered/`, `/gallery/`, `/reviews/`, `/contact/`, `/privacy/`
- A custom 404 page

## Do not invent

Use only facts already in `src/data/site.ts`. If a fact is `null` or marked TODO, leave the TODO. Do not fill it in.

Missing until the client supplies it:

- Companies House company number (`business.companyNumber` is `null`)
- Logo file
- Van photo and job photos (slots are labelled placeholders)
- Before/after captions (`beforeAfterJobs` captions are `null`)
- City & Guilds, CHAS and CITB logo files
- A decision on analytics
- Social share image (`og:image`, 1200×630)

Do not add stock photos of people, fake reviews, star ratings, prices, or extra qualifications.

Reviews in `reviews` are word for word. Do not edit the wording.

## Contacts (already locked)

- Mobile: 07388 614453
- Office: 01228 272745
- Email: dsroofingcumbria@outlook.com
- Address: 6 Rye Close, Carlisle, CA2 4SZ
- Facebook: https://www.facebook.com/NEWDSROOFINGPAGE
- Hours line: Available 24/7
- Legal name: DS ROOFING CUMBRIA LIMITED

## Design

- Do not restyle the homepage unless Luke asks.
- Yellow buttons use navy text, not white text.
- One H1 per page. The homepage H1 is “Trusted Roofers in Carlisle & Cumbria”.
- Plain British English.

## Form

`QuoteForm.astro` posts to Netlify Forms (`name="quote"`, action `/thank-you/`, honeypot field `website`). Do not swap it for another form service. Email notifications go to dsroofingcumbria@outlook.com after the site is on Netlify. That step is not done yet.
