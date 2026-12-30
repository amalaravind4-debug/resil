"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { siteConfig, type PricingPlan } from "@/lib/site-config";
import type { BookMyCabinLivePayload } from "@/lib/bookmycabin";
import SeatStatusBadge from "@/components/showcase/SeatStatusBadge";

export default function LivePricingSection({
  initialData,
  embedded = false,
}: {
  initialData: BookMyCabinLivePayload;
  embedded?: boolean;
}) {
  const [data, setData] = useState<BookMyCabinLivePayload>(initialData);

  useEffect(() => {
    // Skip redundant mount re-fetch when SSR initialData is already fresh (<5 min)
    const syncedTime = Date.parse(initialData.syncedAt);
    const isFreshLive =
      initialData.source === "bookmycabin" &&
      !Number.isNaN(syncedTime) &&
      Date.now() - syncedTime < 5 * 60 * 1000;
    if (isFreshLive) return;

    let active = true;
    fetch("/api/plans", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: BookMyCabinLivePayload | null) => {
        if (active && fresh?.plans?.length) {
          setData(fresh);
        }
      })
      .catch(() => {
        // Keep SSR synced payload
      });
    return () => {
      active = false;
    };
  }, [initialData.source, initialData.syncedAt]);

  const plans = data.plans;
  const gridColsClass =
    plans.length <= 2
      ? "sm:grid-cols-2"
      : plans.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";

  const inner = (
    <>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-white/50">
            Plans &amp; Tariffs
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
            Membership plans
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/60">
            24/7 study access, 13h daily AC (8:30 AM – 9:30 PM), fiber Wi-Fi, and RO water included.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <SeatStatusBadge
            summary={data.seatSummary ?? initialData.seatSummary}
            tone="dark"
          />
          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#72be59]/35 bg-emerald-500/[0.08] px-3 py-1 text-[11px] font-mono text-[#8fd178] hover:bg-emerald-500/[0.14] transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            <span>
              {data.source === "bookmycabin"
                ? "Auto-synced · BookMyCabin"
                : "BookMyCabin Rates"}
            </span>
          </a>
        </div>
      </div>

      <div className={`grid gap-4 ${gridColsClass}`}>
        {plans.map((plan: PricingPlan) => (
          <div
            key={plan.id}
            className={`flex flex-col justify-between rounded-xl border p-5 bg-[#1c1a18] ${
              plan.isPopular
                ? "border-emerald-500/45 ring-1 ring-emerald-500/20"
                : "border-[#efe9de]/[0.08]"
            }`}
          >
            <div>
              <span
                className={`text-[11px] font-medium ${
                  plan.isPopular ? "text-[#72be59]" : "text-white/55"
                }`}
              >
                {plan.badge}
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-white/95">
                {plan.name}
              </h3>
              <div className="mt-2.5 flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  ₹{plan.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-white/50">/{plan.cycle}</span>
              </div>
              <p className="mt-1 text-[11px] font-mono text-white/50">
                {plan.billing}
              </p>
              <p className="mt-3 pt-3 border-t border-[#efe9de]/[0.08] text-xs text-white/65 line-clamp-2">
                {plan.highlight}
              </p>
            </div>

            <a
              href={siteConfig.urls.bookMyCabin.branchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                plan.isPopular
                  ? "bg-[#efe9de] text-[#161513] hover:bg-neutral-200"
                  : "border border-white/[0.12] bg-white/[0.04] text-white/90 hover:bg-white/[0.08]"
              }`}
            >
              <span>{plan.ctaText}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-white/45">
        Refundable caution deposit: ₹500 for dedicated cabins · ₹250 for temporary/4-hour passes.
      </p>
    </>
  );

  if (embedded) {
    return <section aria-label="Membership plans">{inner}</section>;
  }

  return (
    <section
      id="pricing"
      className="scroll-mt-16 border-t border-[#efe9de]/[0.08] bg-[#0c0e13]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {inner}
      </div>
    </section>
  );
}
