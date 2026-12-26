"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function AiEcosystemSection() {
  const [replayCount, setReplayCount] = useState(0);
  const replaying = replayCount > 0;

  return (
    <section
      id="ai"
      className="scroll-mt-16 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>India&apos;s First AI Integrated Reading Room</span>
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
            Meet Bookie AI &amp; Bookiementor
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/70 hover:text-white hover:border-white/20 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay intro</span>
        </button>
      </div>

      {/* Conversational Stage with Backgroundless Mascot Characters */}
      <div
        key={replayCount}
        className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1015] p-5 sm:p-8 space-y-6 sm:space-y-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-3xl"
        />

        {/* Turn 1: Bookie AI (BMC) slides from Left + pops conversation bubble */}
        <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -42 }}
            {...(replaying
              ? { animate: { opacity: 1, x: 0 } }
              : { whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.25 } })}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center shrink-0"
          >
            <div className="relative h-24 w-24 sm:h-32 sm:w-32">
              <Image
                src="/images/bookie-ai-mascot.png"
                alt="Bookie AI character for BookMyCabin (BMC)"
                fill
                sizes="128px"
                className="object-contain drop-shadow-[0_12px_24px_rgba(14,165,233,0.22)]"
              />
            </div>
            <span className="mt-1.5 rounded-full border border-white/[0.12] bg-[#141824] px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
              Bookie AI · BMC
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: -16 }}
            {...(replaying
              ? { animate: { opacity: 1, scale: 1, x: 0 } }
              : {
                  whileInView: { opacity: 1, scale: 1, x: 0 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{ duration: 0.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xl rounded-2xl rounded-bl-sm border border-white/[0.1] bg-[#141720] px-5 py-4 shadow-lg"
          >
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-1.5 bottom-5 h-3 w-3 rotate-45 border-l border-b border-white/[0.1] bg-[#141720]"
            />
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-sm font-semibold text-white/95">
                Bookie AI (BMC)
              </span>
              <span className="text-[11px] font-mono text-emerald-400">
                BookMyCabin Assistant
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              &ldquo;Hi — I&apos;m Bookie AI on BookMyCabin (BMC). I help you check live 130-seat cabin availability, compare passes from ₹800/mo, and answer reading-room queries fast.&rdquo;
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/50">
              <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5">
                Live Seat Lookup
              </span>
              <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5">
                Plan Guidance
              </span>
              <a
                href={siteConfig.urls.bookMyCabin.branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              >
                <span>Open 130-Seat Map</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Turn 2: Bookiementor (TES) slides from Right + pops reply bubble */}
        <div className="relative flex flex-col sm:flex-row-reverse items-center sm:items-end gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, x: 42 }}
            {...(replaying
              ? { animate: { opacity: 1, x: 0 } }
              : { whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.25 } })}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center shrink-0"
          >
            <div className="relative h-28 w-28 sm:h-36 sm:w-36">
              <Image
                src="/images/bookiementor.png"
                alt="Bookiementor character for TES"
                fill
                sizes="144px"
                className="object-contain drop-shadow-[0_12px_24px_rgba(250,204,21,0.16)]"
              />
            </div>
            <span className="mt-1 rounded-full border border-white/[0.12] bg-[#141824] px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
              Bookiementor · TES
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 16 }}
            {...(replaying
              ? { animate: { opacity: 1, scale: 1, x: 0 } }
              : {
                  whileInView: { opacity: 1, scale: 1, x: 0 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{ duration: 0.35, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xl rounded-2xl rounded-br-sm border border-white/[0.1] bg-[#141720] px-5 py-4 shadow-lg"
          >
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-1.5 bottom-5 h-3 w-3 rotate-45 border-r border-t border-white/[0.1] bg-[#141720]"
            />
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-sm font-semibold text-white/95">
                Bookiementor (TES)
              </span>
              <span className="text-[11px] font-mono text-amber-300">
                TES Study Mentor
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              &ldquo;And I&apos;m Bookiementor on TES. Once you settle into your desk, I help turn long study blocks into clear daily targets and structured exam revision.&rdquo;
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-mono text-white/50">
              <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5">
                Study Focus
              </span>
              <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5">
                Daily Goals
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
