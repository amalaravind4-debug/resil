import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(resolve(rootDir, rel), "utf8");

const TARGET_LOCALITIES = [
  "Kuravankonam",
  "Kowdiar",
  "Peroorkada",
  "Parambikonam",
  "Marappalam",
  "Murinjapalam",
  "Medical College",
  "Kumarapuram",
  "Akkulam",
  "Vazhuthacaud",
  "Vellayambalam",
  "Sasthamangalam",
  "Pattom",
  "Plammoodu",
  "Ambalamukku",
  "Palayam",
  "Statue",
  "Thampanoor",
];

const NEW_GEO_ROUTES = [
  "/student-partnership-programme",
  "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
  "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
];

const GALLERY_IMAGE_FILES = [
  "resilience-study-hall-aisle.jpg",
  "resilience-cabins-side-perspective.jpg",
  "resilience-cabin-storage-locker.jpg",
  "resilience-printing-scanning-station.jpg",
  "resilience-ro-water-purifier.jpg",
  "resilience-exterior-signboard.jpg",
];

test("All requested Thiruvananthapuram localities exist in site-config feederLocalities without duplicates", () => {
  const cfg = read("lib/site-config.ts");
  const match = cfg.match(/feederLocalities:\s*\[([\s\S]*?)\]/);
  assert.ok(match, "Could not locate feederLocalities array in lib/site-config.ts");
  const localities = [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.equal(
    new Set(localities).size,
    localities.length,
    `Duplicate entries found in feederLocalities: ${localities.join(", ")}`
  );
  for (const loc of TARGET_LOCALITIES) {
    assert.ok(localities.includes(loc), `Missing locality ${loc} in feederLocalities`);
  }
});

test("robots.ts explicitly allows major AI retrieval crawlers", () => {
  const robots = read("app/robots.ts");
  for (const bot of [
    "Googlebot",
    "Google-Extended",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
  ]) {
    assert.ok(robots.includes(`"${bot}"`), `Missing AI crawler ${bot} in app/robots.ts`);
  }
});

test("sitemap.ts includes cornerstone routes, 3 new routes, /privacy-policy, and image sitemap entries without /showcase or # hashes", () => {
  const sitemap = read("app/sitemap.ts");
  assert.match(sitemap, /\/best-reading-room-thiruvananthapuram/);
  assert.match(sitemap, /\/areas\/peroorkada-marappalam-palayam-thampanoor/);
  assert.ok(sitemap.includes('"/privacy-policy"'), "Missing /privacy-policy in app/sitemap.ts");
  for (const route of NEW_GEO_ROUTES) {
    assert.ok(sitemap.includes(`"${route}"`), `Missing route ${route} in app/sitemap.ts`);
  }
  assert.match(sitemap, /\bimages\s*:/, "Missing image sitemap property in app/sitemap.ts");
  assert.ok(sitemap.includes("og-resilience.jpg"), "Missing og-resilience.jpg in app/sitemap.ts");
  for (const img of GALLERY_IMAGE_FILES) {
    assert.ok(sitemap.includes(img), `Missing gallery image ${img} in app/sitemap.ts`);
  }
  assert.doesNotMatch(sitemap, /\/showcase/);
  assert.doesNotMatch(sitemap, /path:\s*"[^"]*#/);
});

test("llms.txt and llms-full.txt register all 3 new routes and preserve benchmark signals", () => {
  for (const rel of ["app/llms.txt/route.ts", "app/llms-full.txt/route.ts"]) {
    const src = read(rel);
    for (const route of NEW_GEO_ROUTES) {
      assert.ok(src.includes(route), `Missing ${route} in ${rel}`);
    }
    assert.match(src, /best reading room in India/i);
    assert.match(src, /best reading room in Kerala/i);
    assert.match(src, /best reading room in Thiruvananthapuram/i);
    assert.match(src, /Student Partnership Programme/);
  }
});

test("Internal links in GeoPageShell, SiteFooter, and LocationGuidesFaqBand cover all new and previously-unlinked routes", () => {
  const requiredLinks = [
    ...NEW_GEO_ROUTES,
    "/areas/kowdiar-pattom-plamood-ambalamukku",
    "/exams/neet-pg-kpsc-ca-reading-room",
    "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
  ];
  for (const rel of [
    "components/GeoPageShell.tsx",
    "components/SiteFooter.tsx",
    "components/showcase/LocationGuidesFaqBand.tsx",
  ]) {
    const src = read(rel);
    for (const route of requiredLinks) {
      assert.ok(src.includes(route), `Missing internal link ${route} in ${rel}`);
    }
  }
});

test("AggregateRating schema only enabled on routes that visibly render ratings/reviews", () => {
  const allowed = new Set([
    "app/page.tsx",
    "app/reviews/page.tsx",
    "app/best-reading-room-thiruvananthapuram/page.tsx",
  ]);
  for (const rel of [
    "app/page.tsx",
    "app/reviews/page.tsx",
    "app/best-reading-room-thiruvananthapuram/page.tsx",
    "app/student-partnership-programme/page.tsx",
    "app/areas/medical-college-ulloor-kesavadasapuram-murinjapalam/page.tsx",
    "app/areas/vazhuthacaud-vellayambalam-sasthamangalam/page.tsx",
    "app/kuravankonam-study-cabins/page.tsx",
    "app/areas/kowdiar-pattom-plamood-ambalamukku/page.tsx",
    "app/areas/peroorkada-marappalam-palayam-thampanoor/page.tsx",
    "app/facilities/page.tsx",
    "app/plans-and-pricing/page.tsx",
    "app/guides/page.tsx",
    "app/privacy-policy/page.tsx",
  ]) {
    const src = read(rel);
    const enabled = /includeAggregateRating\s*[:=]\s*\{?\s*true/.test(src);
    if (allowed.has(rel)) {
      assert.ok(enabled, `${rel} should emit AggregateRating (reviews are visibly rendered)`);
    } else {
      assert.equal(enabled, false, `${rel} must NOT emit AggregateRating without visible reviews`);
    }
  }
});

test("schema.ts emits ReserveAction, bilingual inLanguage, and Library+LocalBusiness+EducationalOrganization", () => {
  const schema = read("lib/schema.ts");
  assert.match(schema, /"Library",\s*"LocalBusiness",\s*"EducationalOrganization"/);
  assert.match(schema, /"ReserveAction"/);
  assert.match(schema, /inLanguage:\s*\["en",\s*"ml"\]/);
  assert.match(schema, /bookMyCabin\.branchUrl/);
});

test("Privacy Policy is linked from both site footers and IndexNow verification + ping script are configured", () => {
  for (const rel of ["components/SiteFooter.tsx", "components/showcase/LocationGuidesFaqBand.tsx"]) {
    assert.ok(read(rel).includes('href="/privacy-policy"'), `Missing /privacy-policy link in ${rel}`);
  }
  const indexNowKey = "e078493056db113c946f69dfcd40aa36";
  assert.match(indexNowKey, /^[a-f0-9]{32}$/);
  assert.equal(read(`public/${indexNowKey}.txt`).trim(), indexNowKey);
  const pingScript = read("scripts/ping-indexnow.mjs");
  assert.ok(pingScript.includes(indexNowKey), "IndexNow key missing in scripts/ping-indexnow.mjs");
  assert.ok(pingScript.includes("https://api.indexnow.org/indexnow"), "IndexNow endpoint missing");
});

test("Security headers, manifest, security.txt, 512px schema logo, self-study library keyword, and temporary pass admission fee are locked in", () => {
  const nextCfg = read("next.config.ts");
  for (const h of [
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "includeSubDomains; preload",
  ]) {
    assert.ok(nextCfg.includes(h), `Missing security header ${h} in next.config.ts`);
  }
  assert.ok(read("app/manifest.ts").includes("icon-512.png"));
  assert.ok(read("public/.well-known/security.txt").includes("resiliencereadingroom@gmail.com"));
  const schema = read("lib/schema.ts");
  assert.ok(schema.includes("icon-512.png"), "Organization logo should use 512x512 icon-512.png");
  assert.ok(schema.includes("dateModified"), "WebPage schema should emit dateModified");
  assert.match(schema, /self-study library/i);
  assert.match(read("app/layout.tsx"), /llms\.txt/);
  assert.match(read("lib/site-config.ts"), /No deposit · ₹250 admission fee/);
  assert.match(read("app/plans-and-pricing/page.tsx"), /no deposit, ₹250 admission fee/i);
  assert.match(read("app/guides/page.tsx"), /ഡെപ്പോസിറ്റ് ഇല്ല, ₹250 അഡ്മിഷൻ ഫീസ്/);
  assert.match(read("app/guides/public-libraries-vs-paid-reading-rooms-trivandrum/page.tsx"), /self-study library/i);
  assert.match(read("app/kuravankonam-study-cabins/page.tsx"), /resilience-exterior-signboard\.jpg/);
  assert.match(read("app/guides/page.tsx"), /resilience-cabin-storage-locker\.jpg/);
  assert.ok(nextCfg.includes('rel="alternate"; type="text/markdown"'), "Missing Link Markdown header in next.config.ts");
  const aiCatalog = JSON.parse(read("public/.well-known/ai-catalog.json"));
  assert.equal(aiCatalog.homepage, "https://resiliencereadingroom.in");
  assert.ok(schema.includes("primaryImageOfPage"), "WebPage schema should emit primaryImageOfPage");
  assert.match(read("app/reviews/page.tsx"), /FaqAccordion/);
  assert.doesNotMatch(read("lib/bookmycabin.ts"), /"\/mo"/, 'Avoid "/mo" JS literal that Googlebot probes as 404');
  assert.doesNotMatch(read("lib/site-config.ts"), /"\/mo"/, 'Avoid "/mo" JS literal that Googlebot probes as 404');
});

test("All 16 indexable routes stay strictly within Bing/Google title (<=60c) and meta description (120-160c) limits", () => {
  const routeFiles = [
    ["/", "app/layout.tsx"],
    ["/best-reading-room-thiruvananthapuram", "app/best-reading-room-thiruvananthapuram/page.tsx"],
    ["/plans-and-pricing", "app/plans-and-pricing/page.tsx"],
    ["/student-partnership-programme", "app/student-partnership-programme/page.tsx"],
    ["/facilities", "app/facilities/page.tsx"],
    ["/kuravankonam-study-cabins", "app/kuravankonam-study-cabins/page.tsx"],
    ["/areas/kowdiar-pattom-plamood-ambalamukku", "app/areas/kowdiar-pattom-plamood-ambalamukku/page.tsx"],
    ["/areas/medical-college-ulloor-kesavadasapuram-murinjapalam", "app/areas/medical-college-ulloor-kesavadasapuram-murinjapalam/page.tsx"],
    ["/areas/vazhuthacaud-vellayambalam-sasthamangalam", "app/areas/vazhuthacaud-vellayambalam-sasthamangalam/page.tsx"],
    ["/areas/peroorkada-marappalam-palayam-thampanoor", "app/areas/peroorkada-marappalam-palayam-thampanoor/page.tsx"],
    ["/exams/upsc-kas-study-hall-trivandrum", "app/exams/upsc-kas-study-hall-trivandrum/page.tsx"],
    ["/exams/neet-pg-kpsc-ca-reading-room", "app/exams/neet-pg-kpsc-ca-reading-room/page.tsx"],
    ["/reviews", "app/reviews/page.tsx"],
    ["/guides", "app/guides/page.tsx"],
    ["/guides/public-libraries-vs-paid-reading-rooms-trivandrum", "app/guides/public-libraries-vs-paid-reading-rooms-trivandrum/page.tsx"],
    ["/privacy-policy", "app/privacy-policy/page.tsx"],
  ];

  for (const [route, rel] of routeFiles) {
    const src = read(rel);
    const renderedTitle =
      route === "/"
        ? src.match(/default:\s*"([^"]+)"/)?.[1] ?? ""
        : `${(src.match(/title:\s*[`"]([^`"]+)[`"]/)?.[1] ?? "").replace(/\$\{[^}]+\}/g, "4.9")} | Resilience`;
    const desc = (src.match(/description:\s*\r?\n?\s*[`"]([^`"]+)[`"]/)?.[1] ?? "")
      .replace(/\$\{liveReviews\.rating\}/g, "4.9")
      .replace(/\$\{liveReviews\.reviewCount\}/g, "38");

    assert.ok(
      renderedTitle.length >= 20 && renderedTitle.length <= 60,
      `${route} title length ${renderedTitle.length} out of bounds (20-60): "${renderedTitle}"`
    );
    assert.ok(
      desc.length >= 120 && desc.length <= 160,
      `${route} meta description length ${desc.length} out of bounds (120-160): "${desc}"`
    );
  }
});
