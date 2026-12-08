# The Livin Hotels — site clone

An exact mirror of https://thelivinhotels.vercel.app, including all pages, scripts, styles, fonts, images (JPG and WebP), brand marks, partner and OTA logos, `robots.txt`, `sitemap.xml` and the favicon.

## Run locally

```bash
npm start
```

Then open http://localhost:4173. No `npm install` is needed because the server has no dependencies.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/the-experience` | The Experience |
| `/locations` | Locations |
| `/locations/road-no-44-jubilee-hills-hyderabad` | The Livin Jubilee |
| `/locations/hi-tech-city-madhapur-hyderabad` | The Livin Hitech City |
| `/locations/gachibowli-financial-district-hyderabad` | The Livin Financial District |
| `/room-formats` | Rooms & Suites |
| `/room-formats/executive-rooms` | Executive Rooms |
| `/room-formats/studio-rooms` | Studio Rooms |
| `/enquiries/corporate-bookings` | Corporate Bookings |
| `/enquiries/group-bookings` | Group Bookings |
| `/contact` | Contact |
| `/terms-of-service` | Terms of Service |
| any other path | Page Not Found |

## Layout

- `public/`: the deployed site, byte for byte (`index.html`, `assets/`, `images/`, `fonts/`, `brand/`, `partners/`, `ota/`).
- `server.mjs`: a static server that sends app routes to `index.html`, the same way the live Vercel deployment does.
- `vercel.json`: deploys `public/` with the same SPA routing.

## Notes

- The live site is a Vite + React build that was published without source maps, so this mirror contains the compiled bundles, not the original `.tsx` source. To change text or layout, edit the original source repository, or rebuild the pages from this mirror as an editable project.
- The site sends page-view beacons to `/api/site-analytics/collect`, a serverless function that is not public. The local server accepts those calls and discards them.
