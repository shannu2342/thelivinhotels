# The Livin Hotels website

Editable source for https://thelivinhotels.vercel.app, rebuilt from the live site so every page, word, class and asset matches.

Stack: Vite 7, React 19, TypeScript, Tailwind CSS v4, React Router 7, Remotion (animated logo intro).

Versions are pinned to what the live site was built with (React 19.2.4, React Router 7.18.1, Remotion 4.0.487, Tailwind 4.3.2). With these, the build produces the same stylesheet as the live site, and every page renders the same DOM. Upgrade them deliberately, not with `npm update`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ on http://localhost:4173
```

## Where to edit

| What | File |
|---|---|
| Phone numbers, email, address, company name | `src/data/site.ts` → `contact` |
| Hotels (names, areas, descriptions, status) | `src/data/site.ts` → `locations` |
| Room types, sizes, tags, photos | `src/data/site.ts` → `rooms` |
| Room amenities list | `src/data/site.ts` → `roomAmenities` |
| Brand values, FAQs, navigation, footer links | `src/data/site.ts` |
| Corporate / group booking copy, terms of service | `src/data/site.ts` |
| Hero slideshow photos | `src/data/images.ts` |
| Colours and fonts | `src/index.css` → `@theme` |
| Header / footer | `src/components/Header.tsx`, `src/components/Footer.tsx` |
| Home page sections | `src/components/sections/*.tsx` |
| Pages | `src/pages/*.tsx` |
| Page titles, descriptions, social cards | the `<Seo>` tag at the top of each page |
| Structured data (Google rich results) | `src/lib/seo.ts` |
| Images, logos, fonts | `public/` |

Photos: each `.jpg` in `public/images/` has a `.webp` twin that browsers load first. When you replace a photo, replace both.

## Pages

`/`, `/about`, `/the-experience`, `/locations`, `/locations/:slug` (3 hotels), `/room-formats`, `/room-formats/:slug` (2 room types), `/enquiries/corporate-bookings`, `/enquiries/group-bookings`, `/contact`, `/terms-of-service`, and a 404 page.

## Files outside the pages

- `public/llms.txt`, `public/llms-full.txt`: plain-text summaries for AI search engines (ChatGPT, Claude, Perplexity). Update them when hotels, rooms, prices or policies change.
- `public/robots.txt`, `public/sitemap.xml`: search-engine files.
- `public/brand/`: every logo colour variant (green, taupe, white), including ones no page uses yet.
- `vercel.json`: client-side routing, and one-year caching for `/assets`, `/images` and `/fonts`, as on the live deployment.

## Analytics

`src/lib/analytics.ts` sends page views, web vitals and errors to `/api/site-analytics/collect`. `api/site-analytics/collect.ts` is the Vercel function behind it. It answers exactly like the live one (POST → 204, GET → 405). Where the live function stored the events can't be seen from outside, so this one accepts and discards them; add storage there if you want the data. `npm run dev` and `npm run preview` answer the same way locally.

## `mirror/`

A byte-for-byte copy of the live deployment, kept as a reference. Run it with `node mirror/server.mjs` (port 4173, or set `PORT`).
