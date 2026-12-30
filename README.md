# Energy Resource

The https://energyresource.online site, built with [Analog](https://analogjs.org) (Angular), like the BerryTrace landing.
The build turns all 34 pages into ready-made HTML.

## Commands

| Command | What it does |
|---|---|
| `npm install` | install dependencies (once) |
| `npm start` | local site: http://localhost:5180/en/ |
| `npm test` | run the tests |
| `npm run build` | build into `dist/analog/public` |
| `npm run preview` | open the built site locally: http://localhost:4180/en/ |

## Where to change things

| What | Where |
|---|---|
| Phone, email, WhatsApp | `src/app/site.ts` |
| Texts, page titles and descriptions for Google | `src/i18n/<language>.json` |
| Privacy policy and terms | `src/i18n/legal/<language>.json`; their date is `legalUpdated` in `src/app/site.ts` |
| Photos | `public/assets/` (`rasp-*`, `cherry-*`, `straw-*`); `*-thumb.webp` is a smaller copy of `*-hero-m.webp`, 480×853 |
| Page layout | `src/app/berry-page/` |
| Styles | `src/styles.css` |

To add a berry or a language, add it to `src/app/site.ts` and its texts to `src/i18n/`. A berry also needs a page in
`src/app/pages/[lang]/`, and a language needs its lines in `src/app/content.ts`. Addresses, the sitemap and the links
between languages are generated, and the tests report any missing text.

## Google Analytics and Ads

The IDs are read from environment variables at build time. An empty one is off. Google's script loads only after the
visitor accepts the matching cookies.

| Variable | Used for |
|---|---|
| `VITE_GOOGLE_TAG_ID` | Google Analytics 4 measurement ID, `G-XXXXXXXXXX` |
| `VITE_GOOGLE_ADS_ID` | Google Ads ID, `AW-XXXXXXXXXX` |

- **Locally:** put them in a `.env` file in the project root, one `NAME=value` per line. The file is not committed.
- **On the live site:** add them in Cloudflare as build variables (the Worker → Settings → Build), then deploy again.

## Publishing (Cloudflare)

Every push to `main` publishes the site. Build settings in Cloudflare:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
