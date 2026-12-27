import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "react") {
      return {
        shortCircuit: true,
        url: "data:text/javascript,export function cache(fn) { return fn; }",
      };
    }
    if (specifier.startsWith("@/")) {
      const target = resolve(rootDir, specifier.slice(2) + ".ts");
      return {
        shortCircuit: true,
        url: pathToFileURL(target).href,
      };
    }
    return nextResolve(specifier, context);
  },
});

const { normalizeSchemeName, mapSchemeToPlan, parseBookMyCabinPayload } =
  await import("../lib/bookmycabin.ts");

test("normalizeSchemeName fixes upstream typos and title-cases passes", () => {
  assert.equal(normalizeSchemeName("monthly temperory pass"), "Monthly Temporary Pass");
  assert.equal(normalizeSchemeName("  4 hours daily pass  "), "4-Hour Daily Pass");
  assert.equal(normalizeSchemeName("super saver"), "Super Saver");
});

test("mapSchemeToPlan calculates quarterly savings and popular flag", () => {
  const plan = mapSchemeToPlan(
    {
      id: "q-1",
      kind: "long_term",
      scheme_type: "quarterly",
      billing_cycle: "quarterly",
      duration_months: 3,
      effective_monthly_price: 1600,
      name: "super saver",
      hours: 24,
      price: 4800,
      deposit: 500,
      validity_days: 90,
      active: true,
      public_listing_enabled: true,
      seating: "fixed",
    },
    1800
  );

  assert.equal(plan.price, 1600);
  assert.equal(plan.isPopular, true);
  assert.equal(plan.deposit, 500);
  assert.match(plan.badge ?? "", /Save ₹600/);
  assert.match(plan.billing, /₹4,800 \/ 3 mo/);
});

test("mapSchemeToPlan handles short daily shift pass without savings badge", () => {
  const plan = mapSchemeToPlan(
    {
      id: "d-4h",
      kind: "short_term",
      scheme_type: "daily",
      billing_cycle: "monthly",
      duration_months: 1,
      effective_monthly_price: null,
      name: "4 hours daily pass",
      hours: 4,
      price: 800,
      deposit: 250,
      validity_days: 30,
      active: true,
      public_listing_enabled: true,
      seating: "floating",
    },
    1800
  );

  assert.equal(plan.name, "4-Hour Daily Pass");
  assert.equal(plan.badge, "Daily Shift Pass");
  assert.equal(plan.price, 800);
  assert.equal(plan.deposit, 250);
  assert.equal(plan.isPopular, undefined);
  assert.match(plan.billing, /4 hrs\/day/);
});

test("parseBookMyCabinPayload sanitizes seats and strips private owner/student fields", () => {
  const payload = parseBookMyCabinPayload(
    {
      seat_default_price: 1800,
      vacant_count: 2,
      queue_waiting: 1,
      bookable_count: 130,
      owner_name: "PRIVATE_OWNER_DO_NOT_LEAK",
      owner_email: "secret@example.com",
      contact_phone: "+919999999999",
      floors: [{ rows: 11, cols: 23 }],
      schemes: [
        {
          id: "inactive-1",
          kind: "short_term",
          scheme_type: "daily",
          billing_cycle: "monthly",
          duration_months: 1,
          effective_monthly_price: null,
          name: "hidden pass",
          hours: 4,
          price: 500,
          deposit: 0,
          validity_days: 30,
          active: false,
          public_listing_enabled: true,
          seating: "floating",
        },
        {
          id: "temp-1",
          kind: "short_term",
          scheme_type: "monthly",
          billing_cycle: "monthly",
          duration_months: 1,
          effective_monthly_price: null,
          name: "monthly temperory pass",
          hours: 24,
          price: 1200,
          deposit: 250,
          validity_days: 30,
          active: true,
          public_listing_enabled: true,
          seating: "floating",
        },
      ],
      seats: [
        {
          id: "s-1",
          label: "1",
          row: 0,
          col: 0,
          type: "seat",
          vacant: true,
          held: false,
          deposit: 500,
          student_name: "SECRET_STUDENT",
          student_phone: "0000000000",
        },
        { id: "ac-1", label: "", row: 0, col: 5, type: "ac", vacant: false, held: false },
        { id: "in-1", label: "", row: 1, col: 0, type: "entry", vacant: false, held: false },
        { id: "wc-1", label: "", row: 10, col: 22, type: "bathroom", vacant: false, held: false },
        { id: "bad-1", label: "X", row: "not-a-number", col: 2, type: "seat", vacant: false, held: false },
      ],
    },
    "2026-12-27T00:00:00.000Z"
  );

  assert.equal(payload.source, "bookmycabin");
  assert.equal(payload.bookableSeats, 130);
  assert.equal(payload.plans.length, 2); // monthly seat + 1 active scheme
  assert.equal(payload.plans[1].name, "Monthly Temporary Pass");
  assert.deepEqual(payload.seatSummary, {
    vacantCount: 2,
    queueWaiting: 1,
    bookableCount: 130,
  });
  assert.equal(payload.seatLayout?.rows, 11);
  assert.equal(payload.seatLayout?.cols, 23);
  assert.equal(payload.seatLayout?.items.length, 4); // bad row filtered out

  const serialized = JSON.stringify(payload);
  assert.doesNotMatch(serialized, /PRIVATE_OWNER_DO_NOT_LEAK/);
  assert.doesNotMatch(serialized, /secret@example\.com/);
  assert.doesNotMatch(serialized, /9999999999/);
  assert.doesNotMatch(serialized, /SECRET_STUDENT/);
  assert.doesNotMatch(serialized, /0000000000/);

  assert.deepEqual(
    Object.keys(payload.seatLayout.items[0]).sort(),
    ["col", "held", "id", "label", "row", "type", "vacant"]
  );
});

test("parseBookMyCabinPayload falls back cleanly when schemes and seats are empty", () => {
  const payload = parseBookMyCabinPayload({});
  assert.equal(payload.source, "bookmycabin");
  assert.equal(payload.bookableSeats, 130);
  assert.equal(payload.plans.length, 1);
  assert.equal(payload.plans[0].price, 1800);
  assert.equal(payload.seatSummary, undefined);
  assert.equal(payload.seatLayout, undefined);
});

test("mapSchemeToPlan surfaces admission_fee when deposit is 0", () => {
  const plan = mapSchemeToPlan(
    {
      id: "temp-adm",
      kind: "hourly",
      scheme_type: "monthly_duration",
      billing_cycle: "monthly",
      duration_months: 1,
      effective_monthly_price: null,
      name: "Monthly temperory pass",
      hours: 24,
      price: 1200,
      deposit: 0,
      admission_fee: 250,
      validity_days: null,
      active: true,
      public_listing_enabled: true,
      seating: "owner",
    },
    1800
  );

  assert.equal(plan.deposit, 0);
  assert.equal(plan.billing, "24h full-day · No deposit · ₹250 admission fee");
});
