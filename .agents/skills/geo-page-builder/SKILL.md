---
name: geo-page-builder
description: Scaffold verified Thiruvananthapuram GEO sub-pages with GeoPageShell, answer-first copy, BreadcrumbList/FAQPage JSON-LD, and sitemap registration. Do not use for styling changes unrelated to SEO/GEO or editing unverified specs.
---

# GEO Page Builder

1. Read `AGENTS.md` to confirm Master NAP and verified specifications.
2. Create routes under `app/` using `GeoPageShell` with crisp breadcrumbs, a 40-70 word verifiable `directAnswer`, factual specification tables, and matching `buildFaqSchema` if FAQs are shown.
3. Add the route URL cleanly to `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, and `components/SiteFooter.tsx`.
4. Verify with `npx tsc --noEmit` and `npm run build`.
