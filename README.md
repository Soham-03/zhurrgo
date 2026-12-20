# Zhurrgo — Pest Control Website

A Next.js (App Router) + Tailwind CSS v4 + TypeScript site for the fictional pest-control brand **Zhurrgo**, in a Slytherin dark-green and parchment-beige palette.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20.9 or newer.

## Routes (`src/app`)

| Route | File |
|---|---|
| `/` | `page.tsx` — hero with live booking/price estimator, services, pest quiz, process, FAQ |
| `/services` | `services/page.tsx` |
| `/services/[slug]` | `services/[slug]/page.tsx` — 8 statically generated service pages |
| `/business` | `business/page.tsx` |
| `/about` | `about/page.tsx` |
| `/contact` | `contact/page.tsx` |
| `/blog`, `/blog/[slug]` | `blog/...` |
| `/offers` | `offers/page.tsx` — coupon codes with copy button |
| 404 | `not-found.tsx` |

## Where to edit things

- **All content** (services, prices, FAQs, stats, reviews, blog posts, contact details): `src/lib/data.ts`
- **Colours & fonts**: the `@theme` block in `src/app/globals.css` (`forest-*`, `beige-*`, `brass`)
- **Navbar / footer**: `src/components/Navbar.tsx`, `src/components/Footer.tsx`

## Before going live

- Stats, prices and testimonials in `data.ts` are **placeholders** — replace with real figures and genuine reviews.
- The booking and contact forms are front-end only; connect them to an API route or a form service.
- Fonts (Fraunces + Manrope) are self-hosted via `@fontsource-variable`, so builds work offline.
