"use client";

import React, { useState } from "react";
import NextImage from "next/image";
import { m } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import {
  EASE_ARCHITECTURAL,
  MOTION_DURATIONS,
  SHOWCASE_MEDIA,
} from "@/components/showcase/tokens";

/**
 * Refined AI ecosystem showcase for Bookie AI (BMC) & Bookiementor (TES).
 * Zero blur blobs, zero neon glows, zero sparkle icons — quiet espresso craft
 * framing the real backgroundless mascot characters.
 */
export default function AiEcosystemBand() {
  const [replayCount, setReplayCount] = useState(0);
  const replaying = replayCount > 0;

  return (
    <section
      id="ai"
      className="scroll-mt-16 bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[12px] font-mono text-[#72be59]">
              India&apos;s first AI integrated reading room
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12] text-[#efe9de]">
              Guided from live seat lookup to daily study goals
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReplayCount((c) => c + 1)}
            className="inline-flex h-9 items-center gap-2 self-start sm:self-auto rounded-lg border border-[#efe9de]/[0.14] bg-[#1c1a18] px-3.5 text-xs font-mono text-[#b4ac9f] hover:text-[#efe9de] hover:border-[#efe9de]/[0.24] transition-colors active:scale-[0.98]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Replay sequence</span>
          </button>
        </div>

        <div
          key={replayCount}
          className="rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-6 sm:p-10 space-y-10"
        >
          {/* Turn 1: Bookie AI (BMC) */}
          <div className="grid gap-6 md:grid-cols-12 items-end">
            <m.div
              initial={{ opacity: 0, x: -32 }}
              {...(replaying
                ? { animate: { opacity: 1, x: 0 } }
                : {
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: true, amount: 0.25 },
                  })}
              transition={{ duration: MOTION_DURATIONS.enter, ease: EASE_ARCHITECTURAL }}
              className="md:col-span-3 flex flex-col items-center md:items-start"
            >
              <div className="relative h-32 w-32 sm:h-36 sm:w-36">
                <NextImage
                  src={SHOWCASE_MEDIA.bookieAi}
                  alt="Bookie AI character for BookMyCabin (BMC)"
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>
              <p className="mt-2 w-32 sm:w-36 text-center text-[12px] font-mono text-[#b4ac9f]">
                Bookie AI · BMC
              </p>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              {...(replaying
                ? { animate: { opacity: 1, y: 0, scale: 1 } }
                : {
                    whileInView: { opacity: 1, y: 0, scale: 1 },
                    viewport: { once: true, amount: 0.2 },
                  })}
              transition={{
                duration: MOTION_DURATIONS.enter,
                delay: 0.1,
                ease: EASE_ARCHITECTURAL,
              }}
              className="md:col-span-7 rounded-xl border border-[#efe9de]/[0.1] bg-[#25221e] p-6 shadow-[inset_0_1px_0_rgba(239,233,222,0.06)] space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-medium text-[#efe9de]">
                  Bookie AI (BMC)
                </h3>
                <span className="text-[12px] font-mono text-[#72be59]">
                  BookMyCabin assistant
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#b4ac9f] leading-relaxed">
                Check live availability across all 130 cabins, compare passes from ₹800/mo, and get quick answers on timings, deposits, and rules before booking your seat.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-[12px] font-mono text-[#8f877b]">
                <span>Live seat lookup</span>
                <span aria-hidden="true">·</span>
                <span>Plan guidance</span>
                <a
                  href={siteConfig.urls.bookMyCabin.branchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#72be59] hover:text-[#8fd178] transition-colors"
                >
                  <span>Open 130-seat map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </m.div>
          </div>

          <div className="h-px bg-[#efe9de]/[0.08]" />

          {/* Turn 2: Bookiementor (TES) */}
          <div className="grid gap-6 md:grid-cols-12 items-end">
            <m.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              {...(replaying
                ? { animate: { opacity: 1, y: 0, scale: 1 } }
                : {
                    whileInView: { opacity: 1, y: 0, scale: 1 },
                    viewport: { once: true, amount: 0.2 },
                  })}
              transition={{
                duration: MOTION_DURATIONS.enter,
                delay: 0.16,
                ease: EASE_ARCHITECTURAL,
              }}
              className="order-2 md:order-1 md:col-start-3 md:col-span-7 rounded-xl border border-[#efe9de]/[0.1] bg-[#25221e] p-6 shadow-[inset_0_1px_0_rgba(239,233,222,0.06)] space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-medium text-[#efe9de]">
                  Bookiementor (TES)
                </h3>
                <span className="text-[12px] font-mono text-[#d4a359]">
                  TES study mentor
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#b4ac9f] leading-relaxed">
                Once you settle into your desk, Bookiementor turns long ten-hour study blocks into clear daily targets and structured revision checkpoints for competitive exams.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-[12px] font-mono text-[#8f877b]">
                <span>Daily study targets</span>
                <span aria-hidden="true">·</span>
                <span>Revision rhythm</span>
              </div>
            </m.div>

            <m.div
              initial={{ opacity: 0, x: 32 }}
              {...(replaying
                ? { animate: { opacity: 1, x: 0 } }
                : {
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: true, amount: 0.25 },
                  })}
              transition={{
                duration: MOTION_DURATIONS.enter,
                delay: 0.08,
                ease: EASE_ARCHITECTURAL,
              }}
              className="order-1 md:order-2 md:col-span-3 flex flex-col items-center md:items-end"
            >
              <div className="relative h-32 w-32 sm:h-36 sm:w-36">
                <NextImage
                  src={SHOWCASE_MEDIA.bookiementor}
                  alt="Bookiementor character for TES"
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>
              <p className="mt-2 w-32 sm:w-36 text-center text-[12px] font-mono text-[#b4ac9f]">
                Bookiementor · TES
              </p>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
