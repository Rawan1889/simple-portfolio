# simple-portfolio

Personal portfolio for **Rawan Ibrahim** — architect, humanitarian, product designer. Duhok, Kurdistan.

Named aesthetic identity: *Monogram Terminal Editorial* — strict greyscale, near-black canvas that reads part code editor, part editorial magazine.

## Run locally

Pure static — no build step, no dependencies.

Open `index.html` directly in a browser, or serve the folder:

```bash
npx serve .
```

Then visit http://localhost:3000.

## Deploy

**Netlify** — drag the folder into [app.netlify.com/drop](https://app.netlify.com/drop), or connect this repo. No build command needed. Publish directory: `.`

**Vercel** — `vercel` from the folder, or connect the repo. Framework preset: *Other*. No build command.

**GitHub Pages** — repo Settings → Pages → deploy from `main` branch, root.

## Structure

```
index.html            — the whole page
styles.css            — Monogram Terminal design tokens + all sections
script.js             — mobile menu, reveal-on-scroll, torch mosaic, strip nav
img/                  — architecture renders + portrait + mosaic tiles
projects/             — self-contained interactive web pieces (each links from projects strip)
architecture-preview.html — early treatment-comparison sketches (internal)
```

## Sections

- **Torch mosaic hero** — 19-tile grayscale grid of ANKIDA work; a small warm lantern reveals colour where the cursor lands
- **About + portrait** — bio drawn from Ankida studio copy
- **Practice** — 5 cards (AI concepts, architecture, heritage, visualization, web)
- **Work** — real 10-role humanitarian timeline (GIZ, ACTED, Harikar, Elbarlament, Mission East…) + education + partner sectors
- **Architecture** — 6 ANKIDA projects as horizontal snap strips (Stone Veil, Quiet Courtyard, Lantern Palace, Hearth, Ember Gate, Gilded Room), each opening with an annotated sketch
- **Projects** — 13 interactive web pieces from `projects/`, linked externally where deployed
- **Footer** — cinematic wordmark takeover with contact lines

## Type & fonts

Loaded from Google Fonts: **JetBrains Mono** (labels, UI), **Inter** (body), **Merriweather** italic (pull-quote emphasis).

For fully offline / self-hosted delivery, vendor the WOFF2s locally and swap the `<link>` in `index.html` for `@font-face` rules in `styles.css`.

---

© 2026 Rawan Ibrahim
