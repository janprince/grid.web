# GRID website

The public site for GRID: what the app does for a home, and where service
providers join. Ads and flyers land on `/pro` and the trade pages, people apply in
two minutes, the GRID API saves the lead and texts them the GRID Pro app, and
ops follow them through to approval.

Next.js (App Router, Cache Components), Tailwind CSS with GRID's design tokens.

## Pages

| Route | What it is |
|---|---|
| `/` | Brand home: bills, services and joining GRID Pro |
| `/services`, `/services/[service]` | Home services in Accra: what's included, advice, how booking will work (content in `src/content/services.ts`) |
| `/pay`, `/pay/[bill]` | Paying each bill with Mobile Money (content in `src/content/bills.ts`) |
| `/pro` | GRID Pro hub: how it works, earnings, requirements, FAQ |
| `/pro/[trade]` | `cleaners`, `laundry`, `ac-technicians`, `pest-control` (content in `src/content/trades.ts`) |
| `/pro/apply` → `/pro/next` | Application form (server action → `POST /api/v1/provider-leads`), then download and next steps |
| `/download/pro` | Redirects to `GRID_PRO_DOWNLOAD_URL`, or the APK in `public/downloads/` |
| `/help`, `/legal/*`, `/account/delete` | Support, draft legal pages, account deletion |

Earnings come from the live `GET /api/v1/service-catalogue`, cached for an hour,
with the API's rounding. Support contacts in `src/lib/site.ts` are placeholders.

## Search

The site's one address is `https://www.grid.com.gh` (`src/lib/site.ts`); the bare
domain redirects to it. Until launch that address serves `grid-coming-soon`, so
none of this counts in search until both domains move to this project.

- A new page needs its own title and description, `alternates.canonical` with
  its own path, a place in `src/app/sitemap.ts` and a link from another page.
- Don't set `openGraph` on a page: it replaces the shared image and site name
  instead of adding to them.
- `*.vercel.app` copies send `X-Robots-Tag: noindex` (`next.config.ts`).
- Structured data says only what is true today. Add `Service` details when
  bookings open, and never ratings or job postings that don't exist.
- `/services` and `/pay` pages must match the service catalogue and the app.
  Service prices are left out on purpose.

## Run

```bash
cp .env.example .env.local   # set GRID_API_URL and GRID_WEB_KEY
npm install
npm run dev
```

`GRID_WEB_KEY` must match `Leads:WebKey` on the API (32+ characters). Without
it the form shows "Applications aren't open on this site yet".

## Checks

```bash
npm run lint
npm run build
```
