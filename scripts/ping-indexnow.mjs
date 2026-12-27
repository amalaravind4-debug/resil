#!/usr/bin/env node
/**
 * Submits all canonical Resilience Reading Room sitemap URLs to IndexNow
 * (notifying Bing, Yandex, ChatGPT Search / Bing index, Naver, Seznam, Yep).
 *
 * Usage:
 *   npm run seo:indexnow:dry                  # Parse sitemap & print payload without submitting
 *   npm run seo:indexnow                      # Verify live key file, then submit all URLs to IndexNow
 *   node scripts/ping-indexnow.mjs --base=http://localhost:3000 --dry-run
 */

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const INDEXNOW_HOST = "resiliencereadingroom.in";
export const INDEXNOW_KEY = "e078493056db113c946f69dfcd40aa36";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const baseArg = args.find((a) => a.startsWith("--base="))?.slice("--base=".length);
const siteOrigin = (baseArg || `https://${INDEXNOW_HOST}`).replace(/\/+$/, "");

function extractCanonicalSitemapUrls(xml) {
  const urls = [];
  const urlBlocks = xml.matchAll(/<url>([\s\S]*?)<\/url>/g);
  for (const block of urlBlocks) {
    const locMatch = block[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/);
    if (locMatch?.[1]) {
      urls.push(locMatch[1].trim());
    }
  }
  return [...new Set(urls)];
}

async function main() {
  const localKeyPath = resolve(rootDir, "public", `${INDEXNOW_KEY}.txt`);
  const localKey = readFileSync(localKeyPath, "utf8").trim();
  if (localKey !== INDEXNOW_KEY) {
    throw new Error(
      `Local key mismatch in public/${INDEXNOW_KEY}.txt (expected ${INDEXNOW_KEY}, got "${localKey}")`
    );
  }

  const sitemapUrl = `${siteOrigin}/sitemap.xml`;
  console.log(`Fetching sitemap: ${sitemapUrl}`);
  const sitemapRes = await fetch(sitemapUrl, {
    headers: { "User-Agent": "ResilienceIndexNowClient/1.0" },
  });
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${sitemapUrl}: HTTP ${sitemapRes.status}`);
  }
  const sitemapXml = await sitemapRes.text();
  const urlList = extractCanonicalSitemapUrls(sitemapXml);
  if (urlList.length === 0) {
    throw new Error(`No <url><loc> entries found in ${sitemapUrl}`);
  }

  const keyLocation = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };

  if (isDryRun) {
    console.log(`[dry-run] Verified local key file & parsed ${urlList.length} canonical URLs:`);
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  // Verify live key file is reachable BEFORE pinging IndexNow (prevents 403/422)
  console.log(`Verifying live key file: ${keyLocation}`);
  const keyRes = await fetch(keyLocation, {
    headers: { "User-Agent": "ResilienceIndexNowClient/1.0" },
  });
  const liveKeyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || liveKeyBody !== INDEXNOW_KEY) {
    throw new Error(
      `Live IndexNow key file check failed at ${keyLocation} (HTTP ${keyRes.status}). Deploy to production first before running live IndexNow submission.`
    );
  }

  console.log(`Submitting ${urlList.length} URLs to ${INDEXNOW_ENDPOINT}...`);
  const submitRes = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const responseText = (await submitRes.text()).trim();

  if (submitRes.status !== 200 && submitRes.status !== 202) {
    throw new Error(
      `IndexNow rejected submission: HTTP ${submitRes.status}${responseText ? ` — ${responseText}` : ""}`
    );
  }

  console.log(
    `IndexNow accepted ${urlList.length} URLs (HTTP ${submitRes.status}${responseText ? `: ${responseText}` : ""}).`
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
