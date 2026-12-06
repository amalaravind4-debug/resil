---
trigger: model_decision
description: Enforce valid JSON-LD schema, BreadcrumbList, robots AI crawler rules, and llms.txt consistency when editing SEO, metadata, schema, sitemap, or crawler routes.
---

# Schema & Crawler Validation Gate

- Emit valid `application/ld+json` via `lib/schema.ts` helpers (`buildOrganizationSchemaNode`, `buildBreadcrumbSchema`, `buildFaqSchema`).
- Include `AggregateRating` ONLY on pages that visibly display rating/review counts (e.g., `/` and `/reviews`).
- Keep `sameAs` synchronized across BookMyCabin, Google Maps, and WhatsApp.
- Ensure `app/sitemap.ts` outputs real indexable URLs (never URL `#hash` fragments), `app/robots.ts` allows AI retrieval bots (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`), and `/llms.txt` & `/llms-full.txt` reflect verified NAP and live plans.
