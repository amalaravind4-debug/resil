"use client";

import React, { useEffect, useState } from "react";
import NextImage from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Printer,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { siteConfig, type PricingPlan } from "@/lib/site-config";
import type { BookMyCabinLivePayload } from "@/lib/bookmycabin";
import type { ReviewStats } from "@/lib/schema";
import SeatStatusBadge from "@/components/showcase/SeatStatusBadge";
import { EASE_ARCHITECTURAL, MOTION_DURATIONS } from "@/components/showcase/tokens";

interface GalleryPhoto {
  id: string;
  src: string;
  label: string;
  alt: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "hall",
    src: "/gallery/resilience-study-hall-aisle.jpg",
    label: "Main study hall",
    alt: "Quiet main study hall aisle with wooden cabins and ergonomic mesh chairs at Resilience Reading Room, Kuravankonam",
  },
  {
    id: "cabins",
    src: "/gallery/resilience-cabins-side-perspective.jpg",
    label: "Numbered cabins",
    alt: "Row of numbered private wooden study cabins with curved privacy wings at Resilience Reading Room",
  },
  {
    id: "locker",
    src: "/gallery/resilience-cabin-storage-locker.jpg",
    label: "Cabin & locker",
    alt: "Private wooden study cabin with lockable overhead storage locker and warm desk lighting",
  },
  {
    id: "print",
    src: "/gallery/resilience-printing-scanning-station.jpg",
    label: "Self-print station",
    alt: "On-site Konica Minolta bizhub 195 self-service QR printing and scanning station",
  },
  {
    id: "water",
    src: "/gallery/resilience-ro-water-purifier.jpg",
    label: "RO water",
    alt: "Filtered RO drinking water purifier and corridor at Resilience Reading Room",
  },
  {
    id: "exterior",
    src: "/gallery/resilience-exterior-signboard.jpg",
    label: "Market Road",
    alt: "Resilience Reading Room signboard on Market Road, Kuravankonam, Thiruvananthapuram",
  },
];

export default function ZonesAndPlansBand({
  livePlans,
  reviewStats,
}: {
  livePlans: BookMyCabinLivePayload;
  reviewStats: ReviewStats;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const plans = livePlans.plans;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  const selected =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <div className="bg-[#161513] text-[#efe9de] overflow-x-clip">
      {/* Compact Editorial Photo Gallery (2×3 mobile, 3×2 tablet, 6×1 desktop — zero scroll fatigue) */}
      <section
        id="gallery"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-7">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.44, ease: EASE_ARCHITECTURAL }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          >
            <div className="space-y-1.5 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                Gallery · Market Road, Kuravankonam
              </p>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] leading-[1.12]">
                Inside Resilience
              </h2>
            </div>
            <p className="text-xs font-mono text-[#8f877b]">
              Tap any photo to expand
            </p>
          </m.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-3.5">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <m.button
                key={photo.id}
                type="button"
                aria-label={`View ${photo.label} full screen`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.045, 0.22),
                  ease: EASE_ARCHITECTURAL,
                }}
                onClick={() => setSelectedIndex(idx)}
                className="group block w-full text-left relative overflow-hidden rounded-xl border border-[#efe9de]/[0.08] bg-[#12110f] hover:border-[#efe9de]/[0.24] transition-colors will-change-[transform,opacity]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <NextImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                    className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#12110f]/80 via-[#12110f]/25 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                  />
                  <span className="pointer-events-none absolute bottom-2 left-2.5 text-[11px] font-medium text-[#efe9de] sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-[opacity,transform] duration-200">
                    {photo.label}
                  </span>
                  <span className="pointer-events-none absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-md border border-[#efe9de]/[0.16] bg-[#12110f]/75 text-[#efe9de] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="h-3 w-3" strokeWidth={1.5} />
                  </span>
                </div>
              </m.button>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Full-Screen Photo Lightbox with Prev / Next Navigation */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110f]/95 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.label}
          >
            <m.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: MOTION_DURATIONS.overlay, ease: EASE_ARCHITECTURAL }}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-[#efe9de]/[0.12] bg-[#1c1a18]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#efe9de]/[0.08] px-5 py-3.5">
                <div className="flex items-baseline gap-3">
                  <span className="text-[12px] font-mono text-[#72be59] tabular-nums">
                    0{selectedIndex + 1} / 0{GALLERY_PHOTOS.length}
                  </span>
                  <h3 className="text-sm sm:text-base font-medium text-[#efe9de]">
                    {selected.label}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_PHOTOS.length) %
                          GALLERY_PHOTOS.length
                      )
                    }
                    className="rounded-lg border border-[#efe9de]/[0.12] p-1.5 text-[#efe9de] hover:bg-[#25221e] transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                    }
                    className="rounded-lg border border-[#efe9de]/[0.12] p-1.5 text-[#efe9de] hover:bg-[#25221e] transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="ml-1 rounded-lg border border-[#efe9de]/[0.12] p-1.5 text-[#efe9de] hover:bg-[#25221e] transition-colors"
                    aria-label="Close photo"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
              <div className="relative h-[62vh] sm:h-[70vh] w-full bg-[#12110f]">
                <NextImage
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 960px"
                  className="object-contain"
                />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Membership Plans & Live BookMyCabin Seat Map */}
      <section
        id="plans"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08] bg-[#12110f]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-10">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                {livePlans.source === "bookmycabin"
                  ? "Live rates · BookMyCabin"
                  : "Monthly passes"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Simple, clear plans
              </h2>
              <p className="text-sm text-[#b4ac9f]">
                Every pass includes 24/7 entry, 13-hour AC (8:30 AM – 9:30 PM), fiber Wi-Fi, RO drinking water, and Bookie AI &amp; Bookiementor access.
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
          </m.div>

          <div className="overflow-hidden rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
            {plans.map((plan: PricingPlan, idx: number) => (
              <m.div
                key={plan.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.46,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: EASE_ARCHITECTURAL,
                }}
                className={`relative grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-5 py-5 sm:px-6 transition-colors will-change-[transform,opacity] ${
                  plan.isPopular ? "bg-[#25221e]" : "hover:bg-[#221f1b]"
                }`}
              >
                {plan.isPopular && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#72be59]"
                  />
                )}
                <div className="md:col-span-4 space-y-0.5">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-medium text-[#efe9de]">
                      {plan.name}
                    </h3>
                    {plan.isPopular && (
                      <span className="text-[11px] font-mono text-[#72be59]">
                        Most picked
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#8f877b]">{plan.highlight}</p>
                </div>

                <div className="md:col-span-2 lg:col-span-3 text-xs font-mono text-[#b4ac9f] tabular-nums">
                  {plan.billing}
                </div>

                <div className="md:col-span-2 flex items-baseline gap-1 tabular-nums">
                  <span className="text-2xl font-medium text-[#efe9de]">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#8f877b]">/{plan.cycle}</span>
                </div>

                <div className="md:col-span-4 lg:col-span-3 flex md:justify-end">
                  <a
                    href={siteConfig.urls.bookMyCabin.branchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-10 w-full md:w-auto items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 lg:px-4 text-xs lg:text-sm font-medium transition-colors active:scale-[0.98] ${
                      plan.isPopular
                        ? "bg-[#efe9de] text-[#161513] hover:bg-[#e2dacb]"
                        : "border border-[#efe9de]/[0.14] text-[#efe9de] hover:bg-[#efe9de]/[0.06]"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  </a>
                </div>
              </m.div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-xs text-[#b4ac9f]">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#72be59] mt-0.5 shrink-0" strokeWidth={1.5} />
              <span>
                Refundable caution deposit depends on the plan you pick and updates live from BookMyCabin.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Printer className="h-4 w-4 text-[#72be59] mt-0.5 shrink-0" strokeWidth={1.5} />
              <span>
                Need notes printed? The on-site Konica Minolta bizhub 195 self-prints from ₹0.85/page (bulk duplex).
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
