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
  "Pattom",
  "Plammoodu",
  "Ambalamukku",
  "Palayam",
  "Statue",
  "Thampanoor",
];

test("All requested Thiruvananthapuram localities exist in site-config feederLocalities", () => {
  const cfg = read("lib/site-config.ts");
  for (const loc of TARGET_LOCALITIES) {
    assert.ok(cfg.includes(`"${loc}"`), `Missing locality ${loc} in feederLocalities`);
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

test("sitemap.ts includes new SEO cornerstone routes and excludes /showcase and # hashes", () => {
  const sitemap = read("app/sitemap.ts");
  assert.match(sitemap, /\/best-reading-room-thiruvananthapuram/);
  assert.match(sitemap, /\/areas\/peroorkada-marappalam-palayam-thampanoor/);
  assert.doesNotMatch(sitemap, /\/showcase/);
  assert.doesNotMatch(sitemap, /path:\s*"[^"]*#/);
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
    "app/kuravankonam-study-cabins/page.tsx",
    "app/areas/kowdiar-pattom-plamood-ambalamukku/page.tsx",
    "app/areas/peroorkada-marappalam-palayam-thampanoor/page.tsx",
    "app/facilities/page.tsx",
    "app/plans-and-pricing/page.tsx",
    "app/guides/page.tsx",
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
