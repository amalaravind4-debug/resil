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
  validity_days: number | null;
  note?: string;
  active: boolean;
  public_listing_enabled: boolean;
  seating: string;
  full?: boolean;
}

export interface BookMyCabinLivePayload {
  source: "bookmycabin" | "fallback";
  syncedAt: string;
  bookableSeats: number;
  plans: PricingPlan[];
}

const BOOKMYCABIN_PUBLIC_ENDPOINT =
  "https://bookmycabin.in/api/public/rooms/resilience-reading-room-kuravankonam";

function normalizeSchemeName(raw: string): string {
  return raw
    .trim()
    .replace(/\btemperory\b/gi, "Temporary")
    .replace(/\b4 hours daily pass\b/i, "4-Hour Daily Pass")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function mapSchemeToPlan(
  scheme: BookMyCabinScheme,
  baseMonthlyPrice: number
): PricingPlan {
  const name = normalizeSchemeName(scheme.name);
  const deposit = Math.round(scheme.deposit || 0);
  const depositText = deposit > 0 ? `₹${deposit.toLocaleString("en-IN")} deposit` : "No deposit";

  if (scheme.kind === "long_term" && (scheme.duration_months ?? 0) > 1) {
    const months = scheme.duration_months!;
    const monthlyEquiv = Math.round(
      scheme.effective_monthly_price ?? scheme.price / months
    );
    const savings = Math.max(0, baseMonthlyPrice * months - scheme.price);
    const periodLabel = months === 3 ? "Quarterly" : months === 6 ? "Half-Yearly" : months === 12 ? "Annual" : `${months} mo`;
    const badge =
      savings > 0 ? `Save ₹${savings.toLocaleString("en-IN")} · ${periodLabel}` : periodLabel;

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

async function fetchBookMyCabinLivePlansUncached(): Promise<BookMyCabinLivePayload> {
  try {
    const res = await fetch(BOOKMYCABIN_PUBLIC_ENDPOINT, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`BookMyCabin returned HTTP ${res.status}`);
    }

    const data = await res.json();
    const baseMonthly = Math.round(Number(data?.seat_default_price) || 1800);
    const bookableSeats = siteConfig.location.telemetry.totalSeats;

    // Infer dedicated seat deposit from first seat or fallback ₹500
    let seatDeposit = 500;
    if (Array.isArray(data?.seats) && data.seats.length > 0) {
      const sampleDeposit = Number(data.seats[0]?.deposit);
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

    const rawSchemes: BookMyCabinScheme[] = Array.isArray(data?.schemes)
      ? data.schemes
      : [];

    const activeSchemes = rawSchemes
      .filter((s) => s.active !== false && s.public_listing_enabled !== false)
      .sort((a, b) => b.price - a.price)
      .map((s) => mapSchemeToPlan(s, baseMonthly));

    const plans = [monthlySeatPlan, ...activeSchemes];

    return {
      source: "bookmycabin",
      syncedAt: new Date().toISOString(),
      bookableSeats,
      plans: plans.length > 0 ? plans : siteConfig.pricing,
    };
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
