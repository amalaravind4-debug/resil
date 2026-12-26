"use client";

import React from "react";
import NextImage from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_ARCHITECTURAL } from "@/components/showcase/tokens";

const DESIGN_PRINCIPLES = [
  {
    code: "01",
    metric: "50–150",
    label: "Seat cap",
    title: "Capped at 130 cabins",
    detail:
      "Oversized halls turn noisy as foot traffic rises. Keeping every floor inside a 50–150 seat cap preserves quiet across all rows.",
  },
  {
    code: "02",
    metric: "Mid-back",
    label: "Chair profile",
    title: "Back & spine ergonomic seating",
    detail:
      "Chairs support upright lumbar posture for 10–14 hour study blocks instead of pushing the neck forward with thick headrests.",
  },
  {
    code: "03",
    metric: "Recline",
    label: "Rear space",
    title: "Room to lean back for a brief nap",
    detail:
      "Cabin depth clears the aisle partition behind every chair so students can stretch back between long revision cycles.",
  },
  {
    code: "04",
    metric: "Upper",
    label: "Floor level",
    title: "Built to hold focus longer",
    detail:
      "Stepping above street level naturally cuts down repeated walk-outs so deep reading stretches stay unbroken.",
  },
];

/**
 * Architectural philosophy section replacing the generic cutaway box / dev card.
 * Grounded purely in verified Resilience Reading Room engineering decisions.
 */
export default function CabinMovementLab() {
  return (
    <section
      id="compare"
      className="scroll-mt-16 bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-14">
        <div className="grid gap-10 lg:grid-cols-12 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[12px] font-mono text-[#72be59]">
              Spatial standard · Kuravankonam
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.08] text-[#efe9de]">
              Why we built just 130 cabins
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-base text-[#b4ac9f] leading-relaxed">
              Every dimension inside Resilience — cabin count, floor elevation, chair geometry, and rear clearance — solves one problem: keeping serious exam aspirants undisturbed for ten hours a day.
            </p>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1.5 text-sm text-[#72be59] hover:text-[#8fd178] transition-colors"
            >
              <span>Read full facility specifications</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Quiet dark-framed real on-site detail photograph */}
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#12110f]">
              <NextImage
                src="/gallery/resilience-cabins-side-perspective.jpg"
                alt="Row of Resilience Reading Room walnut study cabins with curved acoustic side wings and numbered seats"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-3 text-[12px] font-mono text-[#b4ac9f] tabular-nums">
              <span>Market Road · Real interior</span>
              <span className="text-[#72be59]">130 booths</span>
            </div>
          </div>

          {/* Four architectural rules set as quiet hairline ledger rows */}
          <div className="lg:col-span-7 divide-y divide-[#efe9de]/[0.08] border-t border-b border-[#efe9de]/[0.08]">
            {DESIGN_PRINCIPLES.map((item, idx) => (
              <m.div
                key={item.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: EASE_ARCHITECTURAL,
                }}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-3 space-y-0.5 tabular-nums">
                  <p className="text-xl sm:text-2xl font-normal tracking-[-0.02em] text-[#efe9de]">
                    {item.metric}
                  </p>
                  <p className="text-[12px] font-mono text-[#8f877b]">
                    {item.label}
                  </p>
                </div>
                <div className="sm:col-span-9 space-y-1.5">
                  <h3 className="text-base font-medium text-[#efe9de]">
                    <span className="mr-2.5 text-[12px] font-mono text-[#72be59] tabular-nums">
                      {item.code}
                    </span>
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#b4ac9f] leading-relaxed max-w-xl">
                    {item.detail}
                  </p>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
