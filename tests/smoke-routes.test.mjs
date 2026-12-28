import test from "node:test";
import assert from "node:assert/strict";

const BASE = process.env.BASE_URL || "http://localhost:3000";

const HTML_ROUTES = [
  ["/", /Quiet reading room (&amp;|&) study cabins in Trivandrum/],
  ["/best-reading-room-thiruvananthapuram", /7-point reading room/],
  ["/student-partnership-programme", /Student Partnership Programme/i],
  ["/areas/medical-college-ulloor-kesavadasapuram-murinjapalam", /Medical College/i],
  ["/areas/vazhuthacaud-vellayambalam-sasthamangalam", /Vazhuthacaud/i],
  ["/areas/peroorkada-marappalam-palayam-thampanoor", /Peroorkada/],
  ["/plans-and-pricing", /1,800|800/],
  ["/facilities", /130/],
  ["/reviews", /Resilience/],
  ["/kuravankonam-study-cabins", /Kuravankonam/],
  ["/areas/kowdiar-pattom-plamood-ambalamukku", /Ambalamukku/],
  ["/guides", /Study Space/],
  ["/privacy-policy", /Privacy Policy/i],
];

const NO_AGGREGATE_RATING_ROUTES = new Set([
  "/student-partnership-programme",
  "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
  "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
  "/privacy-policy",
]);

for (const [route, pattern] of HTML_ROUTES) {
  test(`GET ${route} returns HTTP 200, expected content, and valid JSON-LD`, async () => {
    const res = await fetch(`${BASE}${route}`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, pattern);
    assert.doesNotMatch(html, /__next_error__/);
    assert.match(html, /<link[^>]+rel="canonical"/i, `${route} missing canonical`);
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(ldMatches.length >= 1, `${route} missing JSON-LD`);
    for (const m of ldMatches) {
      const parsed = JSON.parse(m[1]);
      assert.equal(parsed["@context"], "https://schema.org");
      assert.ok(Array.isArray(parsed["@graph"]) && parsed["@graph"].length >= 2);
    }
    if (route === "/") {
      assert.match(html, /AggregateRating/);
      assert.doesNotMatch(html, /availability\.svg/);
      assert.doesNotMatch(html, /"seatLayout":/);
    }
    if (NO_AGGREGATE_RATING_ROUTES.has(route)) {
      assert.doesNotMatch(html, /"AggregateRating"/, `${route} must not emit AggregateRating`);
    }
  });
}

test("GET /showcase redirects permanently to /", async () => {
  const res = await fetch(`${BASE}/showcase`, { redirect: "manual" });
  assert.ok(
    res.status === 307 || res.status === 308,
    `Expected 307 or 308 redirect from /showcase, got ${res.status}`
  );
  const location = res.headers.get("location") ?? "";
  assert.ok(
    location.endsWith("/"),
    `Expected /showcase redirect location to end with /, got ${location}`
  );
});

test("GET /api/plans returns valid public plan payload with optional seatLayout", async () => {
  const res = await fetch(`${BASE}/api/plans`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.bookableSeats, 130);
  assert.ok(Array.isArray(data.plans) && data.plans.length >= 1);
  if (data.seatLayout) {
    assert.ok(data.seatLayout.rows > 0 && data.seatLayout.cols > 0);
    assert.ok(Array.isArray(data.seatLayout.items));
  }
  const serialized = JSON.stringify(data);
  assert.doesNotMatch(serialized, /owner_email|student_phone|contact_phone/i);
});

test("GET /robots.txt, /sitemap.xml, /llms.txt, and /llms-full.txt respond 200 with new routes and image sitemap", async () => {
  for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt"]) {
    const res = await fetch(`${BASE}${path}`);
    assert.equal(res.status, 200, `${path} failed`);
    const body = await res.text();
    assert.ok(body.length > 40, `${path} unexpectedly empty`);
    if (path === "/sitemap.xml") {
      assert.doesNotMatch(body, /\/showcase/);
      assert.doesNotMatch(body, /#/);
      assert.match(body, /best-reading-room-thiruvananthapuram/);
      assert.match(body, /student-partnership-programme/);
      assert.match(body, /medical-college-ulloor-kesavadasapuram-murinjapalam/);
      assert.match(body, /vazhuthacaud-vellayambalam-sasthamangalam/);
      assert.match(body, /peroorkada-marappalam-palayam-thampanoor/);
      assert.match(body, /privacy-policy/);
      assert.match(body, /<image:image>/);
      assert.match(body, /<image:loc>.*resilience-study-hall-aisle\.jpg<\/image:loc>/);
    }
    if (path === "/llms.txt" || path === "/llms-full.txt") {
      assert.match(body, /Peroorkada/);
      assert.match(body, /Thampanoor/);
      assert.match(body, /best-reading-room-thiruvananthapuram/);
      assert.match(body, /student-partnership-programme/);
      assert.match(body, /medical-college-ulloor-kesavadasapuram-murinjapalam/);
      assert.match(body, /vazhuthacaud-vellayambalam-sasthamangalam/);
    }
  }
});

test("GET IndexNow verification key file responds 200 with exact 32-char hex key", async () => {
  const key = "e078493056db113c946f69dfcd40aa36";
  const res = await fetch(`${BASE}/${key}.txt`);
  assert.equal(res.status, 200);
  const body = (await res.text()).trim();
  assert.equal(body, key);
});
