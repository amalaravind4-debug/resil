"use client";

import React, { useState } from "react";
import NextImage from "next/image";
import { m } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import {
  EASE_ARCHITECTURAL,
  SHOWCASE_MEDIA,
} from "@/components/showcase/tokens";

interface AiStageRow {
  label: string;
  value: string;
}

const BMC_SPECS: AiStageRow[] = [
  { label: "Live seats", value: "All 130 numbered cabins" },
  { label: "Monthly plans", value: "₹800 (4h) · ₹1,600 (3-mo) · ₹1,800/mo" },
  { label: "Quick answers", value: "Timings, deposits & house rules" },
];

const TES_SPECS: AiStageRow[] = [
  { label: "Daily goals", value: "Clear targets for long study days" },
  { label: "Revision check-ins", value: "Keep your syllabus moving on time" },
  { label: "Built for", value: "UPSC, KAS, NEET-PG, KPSC, CA & GATE" },
];

const JOURNEY_STEPS = [
  { step: "01", text: "Check open cabins on BookMyCabin" },
  { step: "02", text: "Pick your cabin number online" },
  { step: "03", text: "Stay on track daily with Bookiementor" },
];

/**
 * Architectural two-stage AI companion workflow:
 *   Stage 01 · Bookie AI (BMC)      — Before you arrive (live seat lookup & booking guidance)
 *   Stage 02 · Bookiementor (TES)   — At your desk (daily targets & revision cadence)
 *
 * Connected by an animated hairline handoff rail with zero blur blobs, zero neon glows,
 * and zero nested card clutter — grounded in the warm espresso visual grammar of Resilience.
 */
export default function AiEcosystemBand() {
  const [replayCount, setReplayCount] = useState(0);
  const replaying = replayCount > 0;

  const enterProps = (initial: Record<string, number>, target: Record<string, number>) =>
    replaying
      ? { initial, animate: target }
      : { initial, whileInView: target, viewport: { once: true, amount: 0.2 } };

  return (
    <section
      id="ai"
      className="scroll-mt-16 overflow-x-clip bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 space-y-9">
        {/* Header Row */}
        <div className="grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-[12px] font-mono text-[#72be59]">
              India&apos;s first AI integrated reading room
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.08] text-[#efe9de]">
              From picking your seat to finishing your syllabus
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-4">
            <p className="text-sm text-[#b4ac9f] leading-relaxed lg:text-right max-w-sm">
              One assistant helps you check vacancies and book online. The other helps you stay consistent once you sit down to study.
            </p>
            <button
              type="button"
              onClick={() => setReplayCount((c) => c + 1)}
              className="inline-flex h-9 items-center gap-2 self-start lg:self-end rounded-lg border border-[#efe9de]/[0.14] bg-[#1c1a18] px-3.5 text-xs font-mono text-[#b4ac9f] hover:text-[#efe9de] hover:border-[#efe9de]/[0.24] transition-colors active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Replay sequence</span>
            </button>
          </div>
        </div>

        {/* Connected Two-Stage Architectural Workflow */}
        <div key={replayCount} className="space-y-6">
          {/* Desktop Animated Flow Track bridging Stage 01 -> Handoff -> Stage 02 */}
          <div className="hidden lg:grid grid-cols-12 items-center gap-4 px-1 text-[12px] font-mono">
            <m.div
              {...enterProps({ opacity: 0, x: -12 }, { opacity: 1, x: 0 })}
              transition={{ duration: 0.4, ease: EASE_ARCHITECTURAL }}
              className="col-span-3 flex items-center gap-2.5 text-[#efe9de]"
            >
              <span className="h-2 w-2 rounded-full bg-[#72be59]" aria-hidden="true" />
              <span>01 · Before you arrive</span>
            </m.div>

            <div className="col-span-6 flex items-center gap-3">
              <m.div
                {...enterProps({ scaleX: 0 }, { scaleX: 1 })}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_ARCHITECTURAL }}
                style={{ transformOrigin: "left center" }}
                className="h-px flex-1 bg-[#72be59]/45"
              />
              <m.span
                {...enterProps({ opacity: 0 }, { opacity: 1 })}
                transition={{ duration: 0.35, delay: 0.32, ease: EASE_ARCHITECTURAL }}
                className="inline-flex items-center gap-1.5 text-[#8f877b] whitespace-nowrap"
              >
                <span>Seat confirmed</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#8f877b]" strokeWidth={1.5} />
              </m.span>
              <m.div
                {...enterProps({ scaleX: 0 }, { scaleX: 1 })}
                transition={{ duration: 0.55, delay: 0.36, ease: EASE_ARCHITECTURAL }}
                style={{ transformOrigin: "left center" }}
                className="h-px flex-1 bg-[#d4a359]/45"
              />
            </div>

            <m.div
              {...enterProps({ opacity: 0, x: 12 }, { opacity: 1, x: 0 })}
              transition={{ duration: 0.4, delay: 0.42, ease: EASE_ARCHITECTURAL }}
              className="col-span-3 flex items-center justify-end gap-2.5 text-[#efe9de]"
            >
              <span>02 · At your desk</span>
              <span className="h-2 w-2 rounded-full bg-[#d4a359]" aria-hidden="true" />
            </m.div>
          </div>

          {/* Two Balanced Architectural Stage Panels */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Stage 01: Bookie AI (BMC) */}
            <m.article
              {...enterProps({ opacity: 0, x: -32 }, { opacity: 1, x: 0 })}
              transition={{ duration: 0.56, ease: EASE_ARCHITECTURAL }}
              className="flex flex-col justify-between rounded-2xl border border-[#efe9de]/[0.1] bg-[#1c1a18] p-5 sm:p-7 space-y-6 will-change-[transform,opacity]"
            >
              <div className="space-y-6">
                {/* Stage Header */}
                <div className="flex items-center justify-between gap-4 border-b border-[#efe9de]/[0.08] pb-4 text-[12px] font-mono">
                  <span className="text-[#72be59] tabular-nums">01 · BookMyCabin assistant</span>
                  <span className="text-[#8f877b]">Before you book</span>
                </div>

                {/* Mascot Stage + Identity */}
                <div className="grid sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-xl border border-[#efe9de]/[0.08] bg-[#161513] px-5 py-6">
                    <div className="relative h-28 w-28 sm:h-32 sm:w-32">
                      <NextImage
                        src={SHOWCASE_MEDIA.bookieAi}
                        alt="Bookie AI character for BookMyCabin (BMC)"
                        fill
                        sizes="128px"
                        className="object-contain"
                      />
                    </div>
                    <span className="mt-3 text-[11px] font-mono text-[#8f877b]">
                      Bookie AI · BMC
                    </span>
                  </div>

                  <div className="sm:col-span-7 space-y-2.5">
                    <h3 className="text-2xl font-normal tracking-[-0.02em] text-[#efe9de]">
                      Bookie AI (BMC)
                    </h3>
                    <p className="text-sm text-[#b4ac9f] leading-relaxed">
                      Check which of our 130 cabins are open right now, compare passes from ₹800/mo, and ask anything about timings, deposits, or rules before booking.
                    </p>
                  </div>
                </div>

                {/* Hairline Spec Ledger */}
                <dl className="divide-y divide-[#efe9de]/[0.08] border-t border-b border-[#efe9de]/[0.08] text-xs sm:text-sm tabular-nums">
                  {BMC_SPECS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                    >
                      <dt className="text-[#8f877b]">{row.label}</dt>
                      <dd className="text-[#efe9de] font-medium text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[12px] font-mono text-[#8f877b]">
                  Synced with BookMyCabin
                </span>
                <a
                  href={siteConfig.urls.bookMyCabin.branchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#efe9de] px-4 text-xs sm:text-sm font-medium text-[#161513] hover:bg-[#e1d9ca] transition-colors active:scale-[0.98]"
                >
                  <span>Open 130-seat map</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </m.article>

            {/* Stage 02: Bookiementor (TES) */}
            <m.article
              {...enterProps({ opacity: 0, x: 32 }, { opacity: 1, x: 0 })}
              transition={{ duration: 0.56, delay: 0.16, ease: EASE_ARCHITECTURAL }}
              className="flex flex-col justify-between rounded-2xl border border-[#efe9de]/[0.1] bg-[#1c1a18] p-5 sm:p-7 space-y-6 will-change-[transform,opacity]"
            >
              <div className="space-y-6">
                {/* Stage Header */}
                <div className="flex items-center justify-between gap-4 border-b border-[#efe9de]/[0.08] pb-4 text-[12px] font-mono">
                  <span className="text-[#d4a359] tabular-nums">02 · TES study mentor</span>
                  <span className="text-[#8f877b]">Inside your cabin</span>
                </div>

                {/* Mascot Stage + Identity */}
                <div className="grid sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-xl border border-[#efe9de]/[0.08] bg-[#161513] px-5 py-6">
                    <div className="relative h-28 w-28 sm:h-32 sm:w-32">
                      <NextImage
                        src={SHOWCASE_MEDIA.bookiementor}
                        alt="Bookiementor character for TES"
                        fill
                        sizes="128px"
                        className="object-contain"
                      />
                    </div>
                    <span className="mt-3 text-[11px] font-mono text-[#8f877b]">
                      Bookiementor · TES
                    </span>
                  </div>

                  <div className="sm:col-span-7 space-y-2.5">
                    <h3 className="text-2xl font-normal tracking-[-0.02em] text-[#efe9de]">
                      Bookiementor (TES)
                    </h3>
                    <p className="text-sm text-[#b4ac9f] leading-relaxed">
                      Once you sit down at your desk, Bookiementor breaks long study days into doable daily targets and keeps your revision on schedule for competitive exams.
                    </p>
                  </div>
                </div>

                {/* Hairline Spec Ledger */}
                <dl className="divide-y divide-[#efe9de]/[0.08] border-t border-b border-[#efe9de]/[0.08] text-xs sm:text-sm tabular-nums">
                  {TES_SPECS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                    >
                      <dt className="text-[#8f877b]">{row.label}</dt>
                      <dd className="text-[#efe9de] font-medium text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[12px] font-mono text-[#8f877b]">
                  Made for serious exam prep
                </span>
                <a
                  href="#plans"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#efe9de]/[0.16] bg-[#23201c] px-4 text-xs sm:text-sm font-medium text-[#efe9de] hover:bg-[#2c2823] transition-colors active:scale-[0.98]"
                >
                  <span>Compare cabin plans</span>
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </m.article>
          </div>

          {/* Unified Continuity Ribbon tying booking -> cabin -> study rhythm */}
          <m.div
            {...enterProps({ opacity: 0, y: 12 }, { opacity: 1, y: 0 })}
            transition={{ duration: 0.45, delay: 0.24, ease: EASE_ARCHITECTURAL }}
            className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1a1816] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono text-[#b4ac9f] tabular-nums"
          >
            {JOURNEY_STEPS.map((item, idx) => (
              <React.Fragment key={item.step}>
                <div className="flex items-center gap-2.5">
                  <span className={idx === 2 ? "text-[#d4a359]" : "text-[#72be59]"}>
                    {item.step}
                  </span>
                  <span>{item.text}</span>
                </div>
                {idx < JOURNEY_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden md:block h-3.5 w-3.5 text-[#5e584f] shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}
