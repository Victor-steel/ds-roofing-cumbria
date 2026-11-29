# DS Roofing Cumbria Ltd website

New website for **dsroofingcumbria.co.uk**, built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com). It builds to plain static files and is set up to go
live on Netlify, with the free quote form handled by Netlify Forms.

## Where it's up to

| Done | Still to build |
| --- | --- |
| Project setup, Netlify config, robots.txt, sitemap.xml, 301 redirects from the old site | About |
| Shared layout: header, sticky mobile "Call Now" bar, footer, quote form | New Roofs, Slate Roofing, Tiled Roofing, Flat Roofs, Roof Repairs, Roofline |
| Home page | Areas Covered, Gallery, Reviews, Contact |
| Thank-you page (after the form is sent) | Privacy & Cookies policy, custom 404 page |

Links to pages that aren't built yet go nowhere for now; that's expected.

## Run it on your Mac

You need Node.js 20 or newer (`node -v` in Terminal shows your version).

```bash
cd ~/Projects/ds-roofing-cumbria
npm install        # first time only
npm run dev        # then open http://localhost:4321
```

Or ask Cursor or Antigravity to run those two commands for you.

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview at http://localhost:4321 that updates as you edit |
| `npm run build` | Builds the finished site into the `dist/` folder |
| `npm run preview` | Shows the built `dist/` site locally |

## Where things live

| File or folder | What's in it |
| --- | --- |
| `src/data/site.ts` | **Every business detail**: phone numbers, email, address, services, reviews, FAQs, areas, trust points. Change a detail here once and it updates on every page. |
| `src/pages/` | One file per page (`index.astro` is the home page) |
| `src/layouts/BaseLayout.astro` | The page shell: meta tags, Open Graph, the RoofingContractor schema, header, footer |
| `src/components/` | Header, footer, mobile call bar, quote form, icons and image slots |
| `src/styles/global.css` | Brand colours, font, buttons, form styles |
| `netlify.toml` | Netlify build settings, security headers and the 301 redirects from the old site |
| `public/` | Files served as they are (robots.txt, favicon) |

Rules this site follows (from the brief): only use facts DS Roofing has supplied, no stock
photos of people, plain British English, one H1 per page, and a unique meta title and
description on every page.

## Adding photos and the logo

Every photo spot currently shows a labelled placeholder saying what should go there.

1. Put the photo in `src/assets/photos/` (create the folder), e.g. `van.jpg`.
2. At the top of the page file, between the `---` lines, import it:
   `import van from '../assets/photos/van.jpg';`
3. Pass it to the slot: `<ImageSlot src={van} label="..." alt="..." />`
4. Make sure the `alt` text describes what the photo really shows.

Astro then compresses the photo, makes it the right size for each screen and lazy-loads it.

## Going live on Netlify

Netlify's menu names change from time to time, so look for the closest match.

1. **Deploy:** in Netlify, choose *Add new site* and import the project from GitHub (or
   drag the `dist/` folder onto Netlify after running `npm run build`). The build command
   (`npm run build`) and publish folder (`dist`) are already set in `netlify.toml`.
2. **Turn on forms:** go to the site's *Forms* page and enable form detection, then deploy
   again. A form called **quote** should appear.
3. **Email the quotes to DS Roofing:** under *Site configuration > Notifications > Emails and
   webhooks > Form submission notifications*, add an email notification for the **quote**
   form to **dsroofingcumbria@outlook.com**.
4. **Test it:** send a test quote from the live site and check it arrives (look in Outlook's
   Junk folder the first time).
5. **Domain:** add `dsroofingcumbria.co.uk` under *Domain management* and point the DNS at
   Netlify. Once it's live, the old `.html` page addresses redirect to the new pages
   automatically (see `netlify.toml`).

## Still needed from DS Roofing (TODO)

These show on the site as yellow **TODO** markers or labelled placeholders.

- [ ] **Company number** (Companies House), goes in `src/data/site.ts`
- [ ] **Logo** (SVG, or a large PNG with a transparent background) for the header, footer,
      favicon and Google schema. Then check the brand colours in `global.css` against it.
- [ ] **Van photo** (the yellow van, no people in shot) for the home page hero
- [ ] **Job photos** for each service, plus **before/after pairs**, each with a short
      caption (type of job and town)
- [ ] **Accreditation logos**: City & Guilds, CHAS, CITB
- [ ] **Analytics:** decide whether to use any (e.g. Netlify Analytics, which sets no
      cookies), so the privacy policy can say so
- [ ] A photo for social sharing (`og:image`, 1200 x 630)
