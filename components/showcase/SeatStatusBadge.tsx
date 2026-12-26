"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { BookMyCabinSeatSummary } from "@/lib/bookmycabin";

interface SeatStatusBadgeProps {
  summary?: BookMyCabinSeatSummary;
  tone?: "light" | "dark";
}

/**
 * Zero-network live availability badge backed directly by the SSR/API
 * BookMyCabin payload — eliminates the 3.6s external availability.svg embed
 * and prevents cross-route chunk leakage from app/page.
 */
export default function SeatStatusBadge({
  summary,
  tone = "dark",
}: SeatStatusBadgeProps) {
  const isLight = tone === "light";
  const vacant = summary?.vacantCount;
  const total = summary?.bookableCount ?? siteConfig.location.telemetry.totalSeats;
  const queue = summary?.queueWaiting ?? 0;

  let label = `Check live ${total}-seat map`;
  let dotClass = isLight ? "bg-[#2f6619]" : "bg-[#72be59]";

  if (typeof vacant === "number") {
    if (vacant > 0) {
      label = `${vacant} of ${total} cabins open`;
      dotClass = isLight ? "bg-[#2f6619]" : "bg-[#72be59]";
    } else {
      label = queue > 0 ? `Full · ${queue} on waitlist` : "Full · Waitlist open";
      dotClass = "bg-[#b88424]";
    }
  }

  return (
    <a
      href={siteConfig.urls.bookMyCabin.branchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-7 items-center gap-2 rounded-md border px-2.5 text-[12px] font-mono tabular-nums transition-colors ${
        isLight
          ? "border-[#1f1b16]/[0.14] bg-[#f7f4ee]/90 text-[#1f1b16] hover:bg-[#dfddd6]"
          : "border-[#efe9de]/[0.12] bg-[#25221e] text-[#efe9de] hover:border-[#efe9de]/[0.24]"
      }`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.5} />
    </a>
  );
}
