import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(resolve(rootDir, rel), "utf8");

function listShowcaseSourceFiles() {
  const dirs = ["app/showcase", "components/showcase"];
  const files = [];
  for (const dir of dirs) {
    const abs = resolve(rootDir, dir);
    if (!existsSync(abs)) continue;
    for (const entry of readdirSync(abs)) {
      if (/\.(ts|tsx)$/.test(entry)) {
        files.push(`${dir}/${entry}`);
      }
    }
  }
  return files;
}

test("Master NAP & entity lock preserved verbatim in site-config and footer", () => {
  const cfg = read("lib/site-config.ts");
  assert.match(cfg, /Resilience Reading Room/);
  assert.match(
    cfg,
    /TC 24\/1816-4, Market Road, Kuravankonam, Kowdiar P\.O\., Thiruvananthapuram, Kerala 695003/
  );
  assert.match(cfg, /\+91 82812 08267/);
  assert.match(cfg, /\+918281208267/);
  assert.match(cfg, /8\.525861/);
  assert.match(cfg, /76\.954972/);
  assert.match(cfg, /totalSeats:\s*130/);

  // Competitors remain strictly masked as Reading Room A..D
  for (const label of ["Reading Room A", "Reading Room B", "Reading Room C", "Reading Room D"]) {
    assert.ok(cfg.includes(label), `Missing masked competitor row ${label}`);
  }
});

test("Showcase route permanently redirects to /, stays noindex, and is excluded from sitemap.ts", () => {
  const showcasePage = read("app/showcase/page.tsx");
  assert.match(showcasePage, /index:\s*false/);
  assert.match(showcasePage, /follow:\s*false/);
  assert.match(showcasePage, /permanentRedirect\("\/"\)/);

  const homePage = read("app/page.tsx");
  assert.match(homePage, /seatLayout:\s*_omitSeatLayout/);
  assert.match(homePage, /includeAggregateRating:\s*true/);

  const sitemap = read("app/sitemap.ts");
  assert.doesNotMatch(sitemap, /\/showcase/);
  assert.doesNotMatch(sitemap, /path:\s*"[^"]*#/);
});

function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
}

test("Showcase source contains zero removed AI-slop, wood-board, or load-lag regressions", () => {
  const forbidden = [
    ["modestyPanel", /modestyPanel/],
    ["PMREMGenerator", /PMREMGenerator/],
    ["RoomEnvironment", /RoomEnvironment/],
    ["PointLight taskLight", /new\s+(?:THREE\.)?PointLight\s*\(/],
    ["Gemini Omni UI copy", /Gemini Omni/],
    ["external availability.svg", /availability\.svg/],
    ["LiveSeatAvailabilityBadge leak", /LiveSeatAvailabilityBadge/],
    ["3D Solid Model pill copy", /3D Solid Model/],
    ["3D Orbit pill copy", /3D Orbit/],
    ["Play full motion pill copy", /Play full motion/],
    ["animate-pulse / ping", /animate-(pulse|ping)/],
    ["sparkle emoji", /✨/],
    ["generic purple gradient", /(from|via|to)-(purple|indigo|violet)-/],
    ["deprecated PCFSoftShadowMap", /PCFSoftShadowMap/],
  ];

  const files = listShowcaseSourceFiles();
  assert.ok(files.length >= 10, "Expected showcase source files to exist");

  for (const rel of files) {
    const src = stripComments(read(rel));
    for (const [label, pattern] of forbidden) {
      assert.doesNotMatch(src, pattern, `${rel} must not contain ${label}`);
    }
    if (rel !== "components/showcase/tokens.ts") {
      assert.doesNotMatch(
        src,
        /from\s+"framer-motion"[\s\S]*\bmotion\b/,
        `${rel} should use LazyMotion 'm' instead of full 'motion'`
      );
    }
  }

  // Specific invariants
  const scene = read("components/showcase/Cabin3DScene.tsx");
  assert.match(scene, /INTRO_TURNS\s*=\s*2\b/);
  assert.match(scene, /alpha:\s*false/);
  assert.match(scene, /ex\s*>\s*0\.12/);
  assert.doesNotMatch(scene, /setInterval\s*\(/);

  const hero = read("components/showcase/CabinHeroSequence.tsx");
  assert.match(
    hero,
    /import\s+Cabin3DScene\s+from\s+"@\/components\/showcase\/Cabin3DScene"/
  );
  assert.doesNotMatch(hero, /loadCabin3DScene/);
  assert.doesNotMatch(hero, /railScaleX/);
  assert.doesNotMatch(hero, /h-\[2px\]/);

  const client = read("components/showcase/CabinTemplateClient.tsx");
  assert.match(client, /LazyMotion\s+features=\{domAnimation\}\s+strict/);
  assert.match(client, /DeferredBand/);
  assert.match(client, /IntersectionObserver/);
  // Only EveningTransitionBand stays inside DeferredBand; core content bands stay SSR-rendered
  const deferredMatches = client.match(/<DeferredBand\b/g) ?? [];
  assert.equal(
    deferredMatches.length,
    1,
    "Only EveningTransitionBand should be wrapped in DeferredBand so core homepage copy stays SSR-rendered"
  );
  assert.match(
    client,
    /\[content-visibility:auto\][\s\S]*<CabinMovementLab[\s\S]*\[content-visibility:auto\][\s\S]*<AiEcosystemBand[\s\S]*\[content-visibility:auto\][\s\S]*<ZonesMotionBand[\s\S]*\[content-visibility:auto\][\s\S]*<QrPrintBand/
  );

  const header = read("components/showcase/ShowcaseHeader.tsx");
  assert.doesNotMatch(header, /\bpriority\b/);
  assert.doesNotMatch(header, /Original view/);

  const locationBand = read("components/showcase/LocationGuidesFaqBand.tsx");
  assert.doesNotMatch(locationBand, /Original view/);

  const zones = read("components/showcase/ZonesMotionBand.tsx");
  assert.match(zones, /\/showcase\/frames\/discussion/);
  assert.match(zones, /\/showcase\/frames\/dining/);
  assert.match(zones, /frameCount:\s*24/);
  assert.match(zones, /\.webp/);

  const qr = read("components/showcase/QrPrintBand.tsx");
  assert.match(qr, /IntersectionObserver/);
  assert.match(qr, /imagesReady/);
});

test("All WebP showcase assets and 24x2 room frames exist on disk", () => {
  const required = [
    "public/showcase/resilience-logo-96.webp",
    "public/showcase/bookie-ai-mascot-256.webp",
    "public/showcase/bookiementor-288.webp",
    "public/showcase/cabin-hall-evening.webp",
    "public/showcase/walnut-grain.jpg",
    "public/showcase/printing/step-01-scan-qr.webp",
    "public/showcase/printing/step-02-upload-settings.webp",
    "public/showcase/printing/step-03-pay-collect.webp",
    "public/gallery/resilience-cabins-side-perspective.jpg",
    "public/gallery/resilience-study-hall-aisle.jpg",
    "public/gallery/resilience-cabin-storage-locker.jpg",
    "public/gallery/resilience-printing-scanning-station.jpg",
    "public/gallery/resilience-ro-water-purifier.jpg",
    "public/gallery/resilience-exterior-signboard.jpg",
  ];
  for (const rel of required) {
    assert.ok(existsSync(resolve(rootDir, rel)), `Missing required asset: ${rel}`);
  }
  for (const room of ["discussion", "dining"]) {
    for (let i = 1; i <= 24; i++) {
      const f = `public/showcase/frames/${room}/frame-${String(i).padStart(3, "0")}.webp`;
      assert.ok(existsSync(resolve(rootDir, f)), `Missing frame: ${f}`);
    }
  }
});

test("Built / homepage artifact bundles WebGLRenderer, omits bloated seatLayout JSON, and preserves SEO schema", () => {
  const manifestPath = resolve(rootDir, ".next/app-build-manifest.json");
  const htmlPath = resolve(rootDir, ".next/server/app/index.html");
  if (!existsSync(manifestPath) || !existsSync(htmlPath)) {
    return; // Skip only if run before first build
  }

  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const homeChunks = manifest.pages?.["/page"] ?? [];
  assert.ok(homeChunks.length > 0, "Expected /page chunks in manifest");
  let homeHasWebGL = false;
  for (const chunk of homeChunks) {
    const chunkPath = resolve(rootDir, ".next", chunk);
    if (existsSync(chunkPath)) {
      const content = readFileSync(chunkPath, "utf8");
      if (/WebGLRenderer/.test(content)) {
        homeHasWebGL = true;
      }
    }
  }
  assert.ok(homeHasWebGL, "Expected WebGLRenderer inside /page chunks");

  const html = readFileSync(htmlPath, "utf8");
  assert.doesNotMatch(html, /availability\.svg/);
  assert.doesNotMatch(html, /ezgif-frame-001\.jpg/);
  assert.doesNotMatch(html, /"seatLayout":/);
  assert.match(html, /AggregateRating/);
  assert.match(html, /canonical/);
  assert.match(html, /Resilience Reading Room/);
  // Core homepage copy must be present in initial SSR HTML for zero-JS AI crawlers & Googlebot first-wave
  for (const snippet of [
    "Why we built just 130 cabins",
    "From picking your seat to finishing your syllabus",
    "Bookie AI",
    "Bookiementor",
    "Discussion room",
    "Dining space",
    "bizhub 195",
    "Print cost estimator",
    "Student Partnership Programme",
  ]) {
    assert.ok(
      html.includes(snippet),
      `Expected SSR homepage HTML (.next/server/app/index.html) to include "${snippet}"`
    );
  }
});
