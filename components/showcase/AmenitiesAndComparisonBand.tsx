"use client";

import React from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Droplets,
  Heart,
  Star,
  Users,
  Wifi,
  Wind,
  X,
} from "lucide-react";
import { siteConfig, type Facility } from "@/lib/site-config";
import type { GoogleReviewsLivePayload } from "@/lib/google-reviews";
import type { BookMyCabinSeatSummary } from "@/lib/bookmycabin";
import SeatStatusBadge from "@/components/showcase/SeatStatusBadge";
import { EASE_ARCHITECTURAL } from "@/components/showcase/tokens";

const FACILITY_ICONS: Record<
  Facility["iconName"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  wind: Wind,
  clock: Clock,
  wifi: Wifi,
  droplets: Droplets,
  users: Users,
  heart: Heart,
};

export default function AmenitiesAndComparisonBand({
  liveReviews,
  seatSummary,
}: {
  liveReviews: GoogleReviewsLivePayload;
  seatSummary?: BookMyCabinSeatSummary;
}) {
  return (
    <div className="bg-[#161513] text-[#efe9de] overflow-x-clip">
      {/* Amenities & Verified Google Reviews */}
      <section
        id="amenities"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-12">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                Everyday comforts &amp; student reviews
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Everything you need for long study days
              </h2>
            </div>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1.5 text-sm text-[#72be59] hover:text-[#8fd178] transition-colors"
            >
              <span>Full facility specs</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </m.div>

          <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3 border-b border-[#efe9de]/[0.08]">
            {siteConfig.facilities.map((item, idx) => {
              const Icon = FACILITY_ICONS[item.iconName];
              return (
                <m.div
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="border-t border-[#efe9de]/[0.08] py-7 flex items-start gap-4"
                >
                  <Icon
                    className="h-[18px] w-[18px] text-[#8f877b] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div className="space-y-1.5 min-w-0">
                    <h3 className="text-sm font-medium text-[#efe9de]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#b4ac9f] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </m.div>
              );
            })}
          </div>

          {/* Verified Google Rating Banner + Top 3 Student Quotes */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: EASE_ARCHITECTURAL }}
            className="rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-6 sm:p-8 space-y-6 will-change-[transform,opacity]"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#efe9de]/[0.08] pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-mono text-[#72be59] tabular-nums">
                  <Star className="h-4 w-4 fill-[#72be59]" strokeWidth={1.5} />
                  <span>
                    {liveReviews.rating} / 5.0 · {liveReviews.reviewCount} Google reviews
                  </span>
                </div>
                <p className="text-sm text-[#b4ac9f]">
                  Public reviews verified on Google Maps for Resilience Reading Room, Kuravankonam.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <SeatStatusBadge summary={seatSummary} tone="dark" />
                <a
                  href={siteConfig.urls.bookMyCabin.branchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#efe9de] px-4 text-sm font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors active:scale-[0.98]"
                >
                  <span>Live 130-seat map</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3 items-stretch">
              {liveReviews.reviews.slice(0, 3).map((review, idx) => (
                <m.figure
                  key={review.authorName}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.44,
                    delay: idx * 0.08,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <blockquote className="text-xs sm:text-sm text-[#efe9de]/90 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center justify-between gap-2 text-[12px] font-mono text-[#8f877b]">
                    <span className="text-[#b4ac9f]">{review.authorName}</span>
                    <span>{review.relativeTime}</span>
                  </figcaption>
                </m.figure>
              ))}
            </div>
          </m.div>
        </div>
      </section>

      {/* Local Reading Room Comparison (Competitors Strictly Masked A..D) */}
      <section
        id="comparison"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08] bg-[#12110f]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-8">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
            className="space-y-2 max-w-xl"
          >
            <p className="text-[12px] font-mono text-[#72be59]">
              Local comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
              How Resilience compares in Kowdiar
            </h2>
            <p className="text-sm text-[#b4ac9f]">
              Side-by-side look at nearby reading rooms around Kuravankonam and Kowdiar (competitor names kept masked).
            </p>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: EASE_ARCHITECTURAL }}
            className="overflow-x-auto rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18]"
          >
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="border-b border-[#efe9de]/[0.08] text-[#8f877b]">
                <tr>
                  <th className="px-5 py-4 font-normal">Reading room</th>
                  <th className="px-5 py-4 font-normal">Hours &amp; AC</th>
                  <th className="px-5 py-4 font-normal">Live map</th>
                  <th className="px-5 py-4 font-normal">Air &amp; washrooms</th>
                  <th className="px-5 py-4 font-normal">4-hr pass</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe9de]/[0.08]">
                {siteConfig.readingRoomComparison.map((row, idx) => (
                  <m.tr
                    key={row.name}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.055, 0.24),
                      ease: EASE_ARCHITECTURAL,
                    }}
                    className={
                      row.isResilience
                        ? "bg-[#25221e] text-[#efe9de]"
                        : "text-[#b4ac9f]"
                    }
                  >
                    <td className="px-5 py-4 relative">
                      {row.isResilience && (
                        <m.span
                          aria-hidden="true"
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                          style={{ transformOrigin: "top center" }}
                          className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#72be59]"
                        />
                      )}
                      <span
                        className={
                          row.isResilience
                            ? "font-medium text-[#efe9de]"
                            : "font-normal text-[#efe9de]/85"
                        }
                      >
                        {row.name}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono text-[#8f877b]">
                        {row.pinLabel}
                      </span>
                    </td>
                    <td className={`px-5 py-4 ${row.isResilience ? "text-[#efe9de]" : ""}`}>
                      {row.hoursAndAc}
                    </td>
                    <td className="px-5 py-4">
                      {row.hasLiveMap ? (
                        <span className="inline-flex items-center gap-1.5 text-[#72be59]">
                          <Check className="h-4 w-4" strokeWidth={1.5} />
                          <span>{row.liveMapLabel}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#8f877b]">
                          <X className="h-4 w-4 text-[#e5484d]/80" strokeWidth={1.5} />
                          <span>{row.liveMapLabel}</span>
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">{row.hygieneAndAir}</td>
                    <td className="px-5 py-4 font-mono tabular-nums">{row.flexiPass}</td>
                  </m.tr>
                ))}
              </tbody>
            </table>
          </m.div>
        </div>
      </section>
    </div>
  );
}
