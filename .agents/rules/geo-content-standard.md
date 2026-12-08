---
trigger: glob
globs: app/**/*.tsx,components/**/*.tsx
---

# GEO Answer-First Content Standard

- Open every new content route and section cleanly with a concise 40-70 word direct answer containing verified metrics (`130` cabins, `8:30 AM - 9:30 PM` AC, `24/7` access, INR fees, or walking/commute distance from Kuravankonam Market Road).
- Render core text, tariffs, FAQs, and specifications directly via Next.js Server Components (SSR/ISR HTML), never hidden behind click-to-load tabs for primary indexable copy.
- Always pair anchored sections with `scroll-mt-16` so the fixed `h-16` header never clips section headings.
- Sync plan rates through `fetchBookMyCabinLivePlans()` / `/api/plans` with graceful fallback.
