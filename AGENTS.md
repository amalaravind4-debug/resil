# Resilience Reading Room — Workspace Agent Rules (SEO & GEO)

## Immutable Master NAP & Entity Record
- **Name**: `Resilience Reading Room`
- **Address**: `TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003`
- **Landmark**: `~320m from Kuravankonam Junction, Kowdiar P.O.`
- **Phone / WhatsApp**: `+91 82812 08267` (`+918281208267`)
- **Email**: `resiliencereadingroom@gmail.com`
- **Verified Coordinates**: `8.525861, 76.954972`
- **Live Booking**: `https://bookmycabin.in/rooms/resilience-reading-room-kuravankonam`
- **Public Pricing Source**: `https://bookmycabin.in/api/public/rooms/resilience-reading-room-kuravankonam`

## Verified Specifications
- `130` wooden study cabins (capped within `50–150` seats, 24/7 open with inverter backup)
- `13-hour` daily split AC (`8:30 AM – 9:30 PM`)
- `4.9 / 5.0` rating across `38` public reviews (auto-synced via `fetchGoogleReviewsLive()`)
- India's first AI integrated reading room: **Bookie AI (BMC)** & **Bookiementor (TES)**
- On-site Konica Minolta `bizhub 195` QR self-print from `₹0.85/page`
- Partitioned Discussion Room (dedicated Wi-Fi router & plugs), Closed-Door Dining Space, and Prayer Room

## Strict Prohibitions
1. **No competitor names on public pages/comparisons**: Keep rival study halls masked (`Reading Room A`..`D`) in comparison tables.
2. **Never fabricate specs or reviews**: Only use verified pricing (`fetchBookMyCabinLivePlans()`), real timings, and public figures.
3. **Never stuff GBP/Page titles with unrelated cities**: Ground all geographic framing in Thiruvananthapuram (`Kuravankonam`, `Kowdiar`, `Pattom`, `Plammoodu`, `Ambalamukku`, `Nanthankode`).
4. **Visible-Review Schema Compliance**: Never add `AggregateRating` or `Review` JSON-LD to a route unless ratings/reviews visibly render on that same page.

## Post-Deploy Indexing Rule (IndexNow)
- Anytime public pages, SEO metadata, or `app/sitemap.ts` are published or updated and pushed to `origin/main`, confirm Vercel finishes deploying live (HTTP `200`) and immediately run `npm run seo:indexnow` (`scripts/ping-indexnow.mjs`) to ping Bing/IndexNow (`HTTP 200`/`202`). Use `npm run seo:indexnow:dry` for local dry-runs before deploying.
