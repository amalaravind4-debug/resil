---
trigger: always_on
---

# Post-Deploy IndexNow Ping Rule

Whenever public pages, metadata, or `app/sitemap.ts` are published or updated on `resiliencereadingroom.in`:

1. **Wait for live Vercel deployment first**: After pushing to `origin/main`, confirm the updated page(s) and `https://resiliencereadingroom.in/e078493056db113c946f69dfcd40aa36.txt` return HTTP `200` live before submitting.
2. **Ping IndexNow immediately**: Run `npm run seo:indexnow` (`node scripts/ping-indexnow.mjs`) to submit all canonical URLs from `https://resiliencereadingroom.in/sitemap.xml` to `https://api.indexnow.org/indexnow` and verify HTTP `200` or `202` acceptance (notifies Bing, Yandex, and ChatGPT Search / Bing index).
3. **Preview locally without pinging**: For pre-deploy checks, use `npm run seo:indexnow:dry` instead of a live ping.
4. **Preserve the key file**: Do not delete or alter `public/e078493056db113c946f69dfcd40aa36.txt` unless `INDEXNOW_KEY` in `scripts/ping-indexnow.mjs` and SEO tests are updated together.
