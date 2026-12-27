import { cache } from "react";
import { siteConfig, type PricingPlan } from "@/lib/site-config";

export interface BookMyCabinScheme {
  id: string;
  kind: string;
  scheme_type: string;
  billing_cycle: string;
  duration_months: number | null;
  effective_monthly_price: number | null;
  name: string;
  hours: number;
  price: number;
  deposit: number;
  admission_fee?: number | null;
  validity_days: number | null;
  note?: string;
  active: boolean;
  public_listing_enabled: boolean;
  seating: string;
  full?: boolean;
}

export type SeatCellType = "seat" | "ac" | "entry" | "bathroom" | "other";

export interface BookMyCabinSeatCell {
  id: string;
  label: string;
  row: number;
  col: number;
  type: SeatCellType;
  vacant: boolean;
  held: boolean;
}

export interface BookMyCabinSeatSummary {
  vacantCount: number;
  queueWaiting: number;
  bookableCount: number;
}

export interface BookMyCabinSeatLayout extends BookMyCabinSeatSummary {
  rows: number;
  cols: number;
  items: BookMyCabinSeatCell[];
}

export interface BookMyCabinLivePayload {
  source: "bookmycabin" | "fallback";
  syncedAt: string;
  bookableSeats: number;
  plans: PricingPlan[];
  seatSummary?: BookMyCabinSeatSummary;
  seatLayout?: BookMyCabinSeatLayout;
}

const BOOKMYCABIN_PUBLIC_ENDPOINT =
  "https://bookmycabin.in/api/public/rooms/resilience-reading-room-kuravankonam";

export function normalizeSchemeName(raw: string): string {
  return raw
    .trim()
    .replace(/\btemperory\b/gi, "Temporary")
    .replace(/\b4 hours daily pass\b/i, "4-Hour Daily Pass")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function mapSchemeToPlan(
  scheme: BookMyCabinScheme,
  baseMonthlyPrice: number
): PricingPlan {
  const name = normalizeSchemeName(scheme.name);
  const deposit = Math.round(scheme.deposit || 0);
  const admissionFee = Math.round(scheme.admission_fee || 0);
  const feeParts: string[] = [
    deposit > 0 ? `₹${deposit.toLocaleString("en-IN")} deposit` : "No deposit",
  ];
  if (admissionFee > 0) {
    feeParts.push(`₹${admissionFee.toLocaleString("en-IN")} admission fee`);
  }
  const depositText = feeParts.join(" · ");

  if (scheme.kind === "long_term" && (scheme.duration_months ?? 0) > 1) {
    const months = scheme.duration_months!;
    const monthlyEquiv = Math.round(
      scheme.effective_monthly_price ?? scheme.price / months
    );
    const savings = Math.max(0, baseMonthlyPrice * months - scheme.price);
    const periodLabel =
      months === 3
        ? "Quarterly"
        : months === 6
          ? "Half-Yearly"
          : months === 12
            ? "Annual"
            : `${months} mo`;
    const badge =
      savings > 0
        ? `Save ₹${savings.toLocaleString("en-IN")} · ${periodLabel}`
        : periodLabel;

    return {
      id: scheme.id,
      name,
      badge,
      price: monthlyEquiv,
      cycle: "/mo",
      billing: `₹${Math.round(scheme.price).toLocaleString("en-IN")} / ${months} mo · ${depositText}`,
      deposit,
      highlight: `${months * 30}-day seat lock · Best monthly value`,
      ctaText: `Book ${name}`,
      isPopular: scheme.scheme_type === "quarterly",
    };
  }

  const isFullDay = scheme.hours >= 24 || /temp/i.test(name);
  const hoursLabel = isFullDay
    ? "24h full-day"
    : scheme.hours > 0
      ? `${Math.round(scheme.hours)} hrs/day`
      : "Flexible";

  return {
    id: scheme.id,
    name,
    badge: isFullDay ? "Full Day Flexible" : "Daily Shift Pass",
    price: Math.round(scheme.price),
    cycle: "/mo",
    billing: `${hoursLabel} · ${depositText}`,
    deposit,
    highlight: isFullDay
      ? "Full-day entry · Flexible desk"
      : `${Math.round(scheme.hours || 4)}-hour daily AC & Wi-Fi access`,
    ctaText: "View on BookMyCabin",
  };
}

/** Pure parser for BookMyCabin public room JSON — exposes no private owner/student fields. */
export function parseBookMyCabinPayload(
  data: Record<string, unknown>,
  syncedAt = new Date().toISOString()
): BookMyCabinLivePayload {
  const baseMonthly = Math.round(Number(data?.seat_default_price) || 1800);
  const bookableSeats = siteConfig.location.telemetry.totalSeats;

  const rawSeats = Array.isArray(data?.seats)
    ? (data.seats as Array<Record<string, unknown>>)
    : [];

  let seatDeposit = 500;
  if (rawSeats.length > 0) {
    const sampleDeposit = Number(rawSeats[0]?.deposit);
    if (!Number.isNaN(sampleDeposit) && sampleDeposit > 0) {
      seatDeposit = Math.round(sampleDeposit);
    }
  }

  const monthlySeatPlan: PricingPlan = {
    id: "monthly-seat",
    name: "Monthly Seat",
    badge: "Dedicated Cabin",
    price: baseMonthly,
    cycle: "/mo",
    billing: `Billed monthly · ₹${seatDeposit.toLocaleString("en-IN")} deposit`,
    deposit: seatDeposit,
    highlight: "Fixed cabin · Lockable locker",
    ctaText: "Book Monthly",
  };

  const rawSchemes = Array.isArray(data?.schemes)
    ? (data.schemes as BookMyCabinScheme[])
    : [];

  const activeSchemes = rawSchemes
    .filter((s) => s.active !== false && s.public_listing_enabled !== false)
    .sort((a, b) => b.price - a.price)
    .map((s) => mapSchemeToPlan(s, baseMonthly));

  const plans = [monthlySeatPlan, ...activeSchemes];

  let seatLayout: BookMyCabinSeatLayout | undefined;
  let seatSummary: BookMyCabinSeatSummary | undefined;
  const floors = Array.isArray(data?.floors)
    ? (data.floors as Array<Record<string, unknown>>)
    : [];
  const floor = floors[0];

  if (rawSeats.length > 0) {
    const items: BookMyCabinSeatCell[] = rawSeats
      .map((s) => {
        const row = Number(s.row);
        const col = Number(s.col);
        if (Number.isNaN(row) || Number.isNaN(col)) return null;
        const rawType = String(s.type || "seat").toLowerCase();
        const type: SeatCellType =
          rawType === "seat" ||
          rawType === "ac" ||
          rawType === "entry" ||
          rawType === "bathroom"
            ? rawType
            : "other";
        return {
          id: String(s.id ?? `${row}-${col}`),
          label: String(s.label ?? ""),
          row,
          col,
          type,
          vacant: Boolean(s.vacant),
          held: Boolean(s.held),
        };
      })
      .filter((x): x is BookMyCabinSeatCell => x !== null);

    const maxRow = Math.max(0, ...items.map((i) => i.row));
    const maxCol = Math.max(0, ...items.map((i) => i.col));
    const vacantCount = Math.max(0, Math.round(Number(data?.vacant_count) || 0));
    const queueWaiting = Math.max(0, Math.round(Number(data?.queue_waiting) || 0));
    const bookableCount =
      Math.max(0, Math.round(Number(data?.bookable_count) || 0)) || bookableSeats;

    seatSummary = { vacantCount, queueWaiting, bookableCount };
    seatLayout = {
      rows: Math.max(Number(floor?.rows) || 0, maxRow + 1),
      cols: Math.max(Number(floor?.cols) || 0, maxCol + 1),
      vacantCount,
      queueWaiting,
      bookableCount,
      items,
    };
  }

  return {
    source: "bookmycabin",
    syncedAt,
    bookableSeats,
    plans: plans.length > 0 ? plans : siteConfig.pricing,
    seatSummary,
    seatLayout,
  };
}

async function fetchBookMyCabinLivePlansUncached(): Promise<BookMyCabinLivePayload> {
  try {
    const res = await fetch(BOOKMYCABIN_PUBLIC_ENDPOINT, {
      next: { revalidate: 1800 },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(2000),
    });

    if (!res.ok) {
      throw new Error(`BookMyCabin returned HTTP ${res.status}`);
    }

    const data = (await res.json()) as Record<string, unknown>;
    return parseBookMyCabinPayload(data);
  } catch (err) {
    console.warn("[bookmycabin] Live plans fetch failed, using fallback:", err);
    return {
      source: "fallback",
      syncedAt: new Date().toISOString(),
      bookableSeats: siteConfig.location.telemetry.totalSeats,
      plans: siteConfig.pricing,
    };
  }
}

export const fetchBookMyCabinLivePlans = cache(fetchBookMyCabinLivePlansUncached);
