# GRID website

The public site for GRID. At launch its main job is recruiting service
providers: ads and flyers land on `/pro` and the trade pages, people apply in
two minutes, the GRID API saves the lead and texts them the GRID Pro app, and
ops follow them through to approval.

Next.js (App Router, Cache Components), Tailwind CSS with GRID's design tokens.

## Pages

| Route | What it is |
|---|---|
| `/` | Brand home: services, how booking works, bills, launch areas |
| `/pro` | GRID Pro hub: how it works, earnings, requirements, FAQ |
| `/pro/[trade]` | `cleaners`, `laundry`, `ac-technicians`, `pest-control` (content in `src/content/trades.ts`) |
| `/pro/apply` → `/pro/next` | Application form (server action → `POST /api/v1/provider-leads`), then download and next steps |
| `/download/pro` | Redirects to `GRID_PRO_DOWNLOAD_URL`, or the APK in `public/downloads/` |
| `/help`, `/legal/*`, `/account/delete` | Support, draft legal pages, account deletion |

Earnings come from the live `GET /api/v1/service-catalogue`, cached for an hour,
with the API's rounding. Support contacts in `src/lib/site.ts` are placeholders.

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
