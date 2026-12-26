"use client";

import React, { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Maximize2,
  Printer,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { siteConfig, type PricingPlan } from "@/lib/site-config";
import type {
  BookMyCabinLivePayload,
  BookMyCabinSeatLayout,
} from "@/lib/bookmycabin";
import type { ReviewStats } from "@/lib/schema";
import SeatStatusBadge from "@/components/showcase/SeatStatusBadge";
import { EASE_ARCHITECTURAL, MOTION_DURATIONS } from "@/components/showcase/tokens";

const BookMyCabinSeatMap = dynamic(
  () => import("@/components/showcase/BookMyCabinSeatMap"),
  { ssr: false }
);

interface ZonePlate {
  id: string;
  src: string;
  title: string;
  category: "Study Hall" | "Cabins" | "Amenities" | "Location";
  meta: string;
  detail: string;
  specs: string[];
  colSpan: string;
  aspect: string;
  sizes: string;
}

const ZONE_PLATES: ZonePlate[] = [
  {
    id: "hall",
    src: "/gallery/resilience-study-hall-aisle.jpg",
    title: "Central silent hall",
    category: "Study Hall",
    meta: "130 cabins · 50–150 cap",
    detail:
      "Above-ground floor with numbered walnut booths, split AC, ceiling fans, and spine-support mesh chairs.",
    specs: ["130 Cabins", "Split AC", "LED Lighting"],
    colSpan: "md:col-span-6",
    aspect: "aspect-[4/5]",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  {
    id: "locker",
    src: "/gallery/resilience-cabin-storage-locker.jpg",
    title: "Overhead locker & ledge",
    category: "Cabins",
    meta: "Lockable dual shelf",
    detail:
      "Store exam books securely above desk height with recessed 4000K task lighting below.",
    specs: ["Lockable Storage", "4000K LED", "Power Socket"],
    colSpan: "md:col-span-6",
    aspect: "aspect-[4/5]",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  {
    id: "print",
    src: "/gallery/resilience-printing-scanning-station.jpg",
    title: "Konica Minolta bizhub 195",
    category: "Amenities",
    meta: "From ₹0.85 / page",
    detail:
      "Self-service QR print station on Resilience Wi-Fi with automatic UPI release.",
    specs: ["QR Self-Print", "From ₹0.85/pg", "Copy & Scan"],
    colSpan: "md:col-span-4",
    aspect: "aspect-[3/4]",
    sizes: "(max-width: 768px) 100vw, 33vw",
  },
  {
    id: "water",
    src: "/gallery/resilience-ro-water-purifier.jpg",
    title: "RO water & washrooms",
    category: "Amenities",
    meta: "Exhaust-ventilated",
    detail:
      "Filtered drinking water paired with exhaust-ventilated restrooms cleaned daily.",
    specs: ["RO Water", "Exhaust Fans", "Daily Cleaning"],
    colSpan: "md:col-span-4",
    aspect: "aspect-[3/4]",
    sizes: "(max-width: 768px) 100vw, 33vw",
  },
  {
    id: "exterior",
    src: "/gallery/resilience-exterior-signboard.jpg",
    title: "Market Road entrance",
    category: "Location",
    meta: "PIN 695003",
    detail:
      "TC 24/1816-4, Market Road entrance (~320m from Kuravankonam Junction, Kowdiar P.O.) with 2-wheeler parking.",
    specs: ["Market Road", "PIN 695003", "2-Wheeler Parking"],
    colSpan: "md:col-span-4",
    aspect: "aspect-[3/4]",
    sizes: "(max-width: 768px) 100vw, 33vw",
  },
];

const CATEGORIES = ["All", "Study Hall", "Cabins", "Amenities", "Location"] as const;

export default function ZonesAndPlansBand({
  livePlans,
  reviewStats,
  seatLayout,
}: {
  livePlans: BookMyCabinLivePayload;
  reviewStats: ReviewStats;
  seatLayout?: BookMyCabinSeatLayout;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<ZonePlate | null>(null);
  const seatMapGateRef = useRef<HTMLDivElement>(null);
  const [seatMapVisible, setSeatMapVisible] = useState<boolean>(false);
  const plans = livePlans.plans;

  useEffect(() => {
    const el = seatMapGateRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeatMapVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeatMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filtered =
    activeCategory === "All"
      ? ZONE_PLATES
      : ZONE_PLATES.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div className="bg-[#161513] text-[#efe9de]">
      <section
        id="gallery"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                Verified on-site · Market Road, Kuravankonam
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Inside Resilience Reading Room
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter interior photos"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#efe9de]/[0.08] bg-[#1c1a18] p-1 w-fit"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      isActive
                        ? "bg-[#efe9de] text-[#161513]"
                        : "text-[#b4ac9f] hover:text-[#efe9de]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {filtered.map((plate, idx) => (
              <m.button
                key={plate.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: EASE_ARCHITECTURAL,
                }}
                onClick={() => setSelected(plate)}
                className={`group text-left flex flex-col overflow-hidden rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] hover:border-[#efe9de]/[0.2] transition-colors ${
                  activeCategory === "All"
                    ? plate.colSpan
                    : filtered.length === 1
                      ? "md:col-span-6 md:col-start-4"
                      : "md:col-span-6"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#12110f] ${
                    activeCategory === "All" ? plate.aspect : "aspect-[4/5] max-h-[540px]"
                  }`}
                >
                  <NextImage
                    src={plate.src}
                    alt={plate.title}
                    fill
                    sizes={activeCategory === "All" ? plate.sizes : "(max-width: 768px) 100vw, 50vw"}
                    className="object-cover object-center transition-opacity duration-200 group-hover:opacity-90"
                  />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-[#efe9de]/[0.14] bg-[#12110f]/75 text-[#efe9de] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-2 w-full">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-medium text-[#efe9de]">
                      {plate.title}
                    </h3>
                    <span className="text-[12px] font-mono text-[#72be59] shrink-0 tabular-nums">
                      {plate.meta}
                    </span>
                  </div>
                  <p className="text-xs text-[#b4ac9f] leading-relaxed">
                    {plate.detail}
                  </p>
                </div>
              </m.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110f]/95 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <m.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: MOTION_DURATIONS.overlay, ease: EASE_ARCHITECTURAL }}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-[#efe9de]/[0.12] bg-[#1c1a18]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#efe9de]/[0.08] px-5 py-4">
                <div>
                  <span className="text-[12px] font-mono text-[#72be59]">
                    {selected.category}
                  </span>
                  <h3 className="text-base font-medium text-[#efe9de]">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-[#efe9de]/[0.12] p-1.5 text-[#efe9de] hover:bg-[#25221e] transition-colors"
                  aria-label="Close photo"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              <div className="relative h-[54vh] sm:h-[62vh] w-full bg-[#12110f]">
                <NextImage
                  src={selected.src}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-contain"
                />
              </div>
              <div className="border-t border-[#efe9de]/[0.08] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#b4ac9f]">{selected.detail}</p>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[#b4ac9f] shrink-0">
                  {selected.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-md border border-[#efe9de]/[0.1] bg-[#25221e] px-2 py-0.5"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      <section
        id="plans"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08] bg-[#12110f]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                {livePlans.source === "bookmycabin"
                  ? "Auto-synced · BookMyCabin"
                  : "BookMyCabin tariff schedule"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Membership plans
              </h2>
              <p className="text-sm text-[#b4ac9f]">
                24/7 access, 13-hour AC (8:30 AM – 9:30 PM), fiber Wi-Fi, RO water, and Bookie AI / Bookiementor support included.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <SeatStatusBadge summary={livePlans.seatSummary} tone="dark" />
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#b4ac9f] hover:text-[#efe9de] transition-colors tabular-nums"
              >
                <Star className="h-3.5 w-3.5 fill-[#72be59] text-[#72be59]" strokeWidth={1.5} />
                <span>
                  {reviewStats.rating} ({reviewStats.reviewCount} reviews)
                </span>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
            {plans.map((plan: PricingPlan) => (
              <div
                key={plan.id}
                className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-5 py-5 sm:px-6 transition-colors ${
                  plan.isPopular ? "bg-[#25221e]" : "hover:bg-[#221f1b]"
                }`}
              >
                <div className="md:col-span-4 space-y-0.5">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-medium text-[#efe9de]">
                      {plan.name}
                    </h3>
                    {plan.isPopular && (
                      <span className="text-[11px] font-mono text-[#72be59]">
                        Best value
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#8f877b]">{plan.highlight}</p>
                </div>

                <div className="md:col-span-3 text-xs font-mono text-[#b4ac9f] tabular-nums">
                  {plan.billing}
                </div>

                <div className="md:col-span-2 flex items-baseline gap-1 tabular-nums">
                  <span className="text-2xl font-medium text-[#efe9de]">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#8f877b]">{plan.cycle}</span>
                </div>

                <div className="md:col-span-3 flex md:justify-end">
                  <a
                    href={siteConfig.urls.bookMyCabin.branchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-10 w-full md:w-auto items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors active:scale-[0.98] ${
                      plan.isPopular
                        ? "bg-[#efe9de] text-[#161513] hover:bg-[#e2dacb]"
                        : "border border-[#efe9de]/[0.14] text-[#efe9de] hover:bg-[#efe9de]/[0.06]"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-xs text-[#b4ac9f]">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#72be59] mt-0.5 shrink-0" strokeWidth={1.5} />
              <span>
                Refundable caution deposit varies by plan and is synced live per row from BookMyCabin.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Printer className="h-4 w-4 text-[#72be59] mt-0.5 shrink-0" strokeWidth={1.5} />
              <span>
                On-site Konica Minolta bizhub 195 QR self-printing starts from ₹0.85/page (duplex bulk rate).
              </span>
            </div>
          </div>

          <div
            ref={seatMapGateRef}
            className="rounded-2xl border border-[#efe9de]/[0.08] bg-[#eae8e3] p-4 sm:p-5 space-y-2.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-[#1f1b16]">
              <h3 className="text-sm font-medium">
                Live Resilience 130-cabin BookMyCabin floor plan
              </h3>
              <span className="text-[12px] font-mono text-[#564e44]">
                Click any cabin number to inspect status
              </span>
            </div>
            {seatMapVisible ? (
              <BookMyCabinSeatMap initialLayout={seatLayout} />
            ) : (
              <div className="min-h-[212px] rounded-xl border border-[#1f1b16]/[0.1] bg-[#f7f4ee]/90 p-4 text-xs font-mono text-[#564e44]">
                Live 130-cabin BookMyCabin floor plan loads as you scroll here.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
