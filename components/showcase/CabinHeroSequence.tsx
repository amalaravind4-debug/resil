"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import NextImage from "next/image";
import Link from "next/link";
import {
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, MessageCircle, Phone, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type {
  BookMyCabinLivePayload,
  BookMyCabinSeatLayout,
  BookMyCabinSeatSummary,
} from "@/lib/bookmycabin";
import type { ReviewStats } from "@/lib/schema";
import SeatStatusBadge from "@/components/showcase/SeatStatusBadge";

import Cabin3DScene from "@/components/showcase/Cabin3DScene";

const BookMyCabinSeatMap = dynamic(
  () => import("@/components/showcase/BookMyCabinSeatMap"),
  { ssr: false }
);

const STUDIO_PAPER_HEX = "#eae8e3";

interface CabinHeroSequenceProps {
  reviewStats: ReviewStats;
  seatSummary?: BookMyCabinSeatSummary;
  onSeatLayoutLoaded?: (layout: BookMyCabinSeatLayout) => void;
}

/**
 * Direct scroll-coupled Framer Motion + Three.js cabin choreography:
 *   - 0.00–0.14: Assembled 3D walnut cabin on RIGHT (after 0.52s 2-turn load spin), Chapter 00 LEFT
 *   - 0.14–0.42: Exploded 3D anatomy RIGHT, Chapter 01 spec ledger LEFT
 *   - 0.42–0.54: Smooth rejoin, left copy clears cleanly
 *   - 0.52–0.78: Full 3D 360° turntable rotation (solid walnut rear at 180°) gliding RIGHT → LEFT
 *   - 0.78–1.00: Lands LEFT with crisp Light/Climate/Power AND live 11×23 BMC Resilience seat map RIGHT
 *
 * Uses pure continuous useTransform opacity/y (ZERO AnimatePresence blank-column stalls!).
 */
export default function CabinHeroSequence({
  reviewStats,
  seatSummary,
  onSeatLayoutLoaded,
}: CabinHeroSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const manualYawOffsetRef = useRef<number>(0);
  const manualExplodeOverrideRef = useRef<number | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const dragRef = useRef<{
    pointerId: number | null;
    engaged: boolean;
    startX: number;
    startY: number;
    baseYaw: number;
  }>({
    pointerId: null,
    engaged: false,
    startX: 0,
    startY: 0,
    baseYaw: 0,
  });

  const [sceneFailed, setSceneFailed] = useState<boolean>(false);
  const [seatLayout, setSeatLayout] = useState<BookMyCabinSeatLayout | undefined>(
    undefined
  );
  const [shouldMountSeatMap, setShouldMountSeatMap] = useState<boolean>(false);

  // Silently fetch live 11x23 BookMyCabin layout shortly after initial hero paint
  // so it does NOT block First Paint yet is 100% ready by Act 4 and #plans!
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      fetch("/api/plans", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((payload: BookMyCabinLivePayload | null) => {
          if (!active || !payload?.seatLayout?.items?.length) return;
          setSeatLayout(payload.seatLayout);
          onSeatLayoutLoaded?.(payload.seatLayout);
        })
        .catch(() => {
          // BookMyCabinSeatMap handles fallback link cleanly
        });
    }, 1200);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [onSeatLayoutLoaded]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Match original snappy homepage spring (320 / 38 vs sluggish 110 / 26)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    mass: 0.25,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest >= 0.45) {
      setShouldMountSeatMap((prev) => (prev ? prev : true));
    }
  });

  // Continuous, zero-gap, zero-overlap crossfades (never blank / never colliding)
  const ch0Opacity = useTransform(smoothProgress, [0, 0.11, 0.15], [1, 1, 0]);
  const ch0Y = useTransform(smoothProgress, [0, 0.11, 0.15], [0, 0, -14]);
  const ch0PE = useTransform(ch0Opacity, (v) => (v > 0.2 ? "auto" : "none"));

  const ch1Opacity = useTransform(smoothProgress, [0.15, 0.19, 0.44, 0.49], [0, 1, 1, 0]);
  const ch1Y = useTransform(smoothProgress, [0.15, 0.19, 0.44, 0.49], [14, 0, 0, -14]);
  const ch1PE = useTransform(ch1Opacity, (v) => (v > 0.2 ? "auto" : "none"));

  // Combined 03 + 04 landing on RIGHT (0.76 -> 1.00) so the BMC seat map is unmissable!
  const chRightOpacity = useTransform(smoothProgress, [0.76, 0.81, 1], [0, 1, 1]);
  const chRightY = useTransform(smoothProgress, [0.76, 0.81, 1], [16, 0, 0]);
  const chRightPE = useTransform(chRightOpacity, (v) => (v > 0.2 ? "auto" : "none"));

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button, input")) return;
    dragRef.current = {
      pointerId: e.pointerId,
      engaged: false,
      startX: e.clientX,
      startY: e.clientY,
      baseYaw: manualYawOffsetRef.current,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d.pointerId === null) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.engaged) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        d.engaged = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      } else if (Math.abs(dy) > 10) {
        d.pointerId = null;
        return;
      } else {
        return;
      }
    }
    manualYawOffsetRef.current = d.baseYaw + (dx / 240) * Math.PI;
    wakeRef.current?.();
  };

  const onPointerUp = () => {
    dragRef.current.pointerId = null;
    dragRef.current.engaged = false;
  };

  return (
    <section
      id="movement"
      ref={sectionRef}
      style={{ backgroundColor: STUDIO_PAPER_HEX }}
      className="relative h-[440vh] w-full text-[#1f1b16] select-none overflow-x-clip"
    >
      <div
        className="sticky top-0 flex h-[100dvh] w-full flex-col overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="relative flex-1 min-h-0 mt-16">
          <div className="absolute inset-x-0 bottom-16 top-[40%] sm:top-[50%] lg:bottom-0 lg:top-0 z-10">
            {sceneFailed ? (
              <div className="flex h-full w-full items-center justify-center px-6">
                <div className="relative h-[85%] w-full max-w-[380px]">
                  <NextImage
                    src="/resil-animation/ezgif-frame-001.jpg"
                    alt="Resilience Reading Room private wooden study cabin"
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-contain"
                  />
                </div>
              </div>
            ) : (
              <Cabin3DScene
                progress={smoothProgress}
                manualYawOffsetRef={manualYawOffsetRef}
                manualExplodeOverrideRef={manualExplodeOverrideRef}
                wakeRef={wakeRef}
                reducedMotion={false}
                onUnavailable={() => setSceneFailed(true)}
              />
            )}
          </div>

          {/* Chapter 00 — Left Hero */}
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-start lg:items-center px-4 pt-5 sm:px-6 lg:px-8 lg:pt-0">
            <m.div
              style={{ opacity: ch0Opacity, y: ch0Y, pointerEvents: ch0PE }}
              className="w-full lg:w-[44%] max-w-[500px] space-y-3.5 sm:space-y-5 will-change-[transform,opacity]"
            >
              <p className="text-[12px] font-mono text-[#564e44] tabular-nums">
                Kuravankonam, Kowdiar · 130 cabins
              </p>
              <h1 className="text-[32px] sm:text-[46px] lg:text-[56px] font-normal tracking-[-0.03em] leading-[1.04] text-[#1f1b16]">
                Quiet reading room &amp; study cabins in Trivandrum
              </h1>
              <p className="text-[14px] sm:text-[16px] leading-[1.55] text-[#564e44] max-w-[29rem]">
                A calm 24/7 reading room in Trivandrum with 130 wooden cabins on an upper floor in Kuravankonam, 13-hour AC, and live booking from ₹800/mo.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href={siteConfig.urls.bookMyCabin.branchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-lg bg-[#1f1b16] px-4 sm:px-5 text-xs sm:text-sm font-medium text-[#f2efe8] hover:bg-[#332c24] transition-colors active:scale-[0.98]"
                >
                  <span>Book seat</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <a
                  href={siteConfig.urls.whatsapp.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-lg border border-[#1f1b16]/[0.16] bg-[#f7f4ee]/95 px-3.5 sm:px-4 text-xs sm:text-sm font-medium text-[#1f1b16] hover:bg-[#dfddd6] transition-colors active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 text-[#2f6619]" strokeWidth={1.5} />
                  <span>{siteConfig.location.displayPhone}</span>
                </a>
              </div>
              <div className="hidden sm:flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-2 text-[13px] font-mono text-[#564e44] hover:text-[#1f1b16] transition-colors tabular-nums"
                >
                  <Star className="h-3.5 w-3.5 fill-[#2f6619] text-[#2f6619]" strokeWidth={1.5} />
                  <span>
                    {reviewStats.rating} / 5.0 · {reviewStats.reviewCount} Google reviews
                  </span>
                </Link>
                <SeatStatusBadge summary={seatSummary} tone="light" />
              </div>
            </m.div>
          </div>

          {/* Chapter 01 — Student Partnership Programme (left of exploded 3D cabin) */}
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-start lg:items-center px-4 pt-5 sm:px-6 lg:px-8 lg:pt-0">
            <m.div
              style={{ opacity: ch1Opacity, y: ch1Y, pointerEvents: ch1PE }}
              className="w-full lg:w-[42%] max-w-[490px] space-y-3.5 sm:space-y-4 will-change-[transform,opacity]"
            >
              <p className="text-[12px] font-mono text-[#2f6619]">
                Introducing all-new
              </p>
              <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-normal tracking-[-0.025em] leading-[1.06] text-[#1f1b16]">
                Student Partnership Programme
              </h2>
              <p className="text-[13px] sm:text-[15px] leading-[1.55] text-[#564e44] max-w-[29rem]">
                Here, you aren&apos;t just renting a desk. Students are treated as partners in their seat — with a real opportunity to share 50–70% of seat revenue.
              </p>
              <dl className="divide-y divide-[#1f1b16]/[0.1] border-t border-b border-[#1f1b16]/[0.1] text-xs sm:text-sm tabular-nums">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#564e44]">Seat ownership feel</dt>
                  <dd className="text-[#1f1b16] font-medium text-right">
                    Treated as a partner on your cabin
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#564e44]">Revenue share</dt>
                  <dd className="text-[#2f6619] font-medium text-right">
                    50–70% seat revenue opportunity
                  </dd>
                </div>
                <div className="hidden sm:flex py-2.5 items-baseline justify-between gap-4">
                  <dt className="text-[#564e44]">Details &amp; onboarding</dt>
                  <dd className="text-[#1f1b16] font-medium text-right">
                    Direct call with Resilience team
                  </dd>
                </div>
              </dl>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href={`tel:${siteConfig.location.phone}`}
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-lg bg-[#1f1b16] px-4 sm:px-5 text-xs sm:text-sm font-medium text-[#f2efe8] hover:bg-[#332c24] transition-colors active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4 text-[#72be59]" strokeWidth={1.5} />
                  <span>Call now</span>
                </a>
                <a
                  href={siteConfig.urls.whatsapp.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-lg border border-[#1f1b16]/[0.16] bg-[#f7f4ee]/95 px-3.5 sm:px-4 text-xs sm:text-sm font-medium text-[#1f1b16] hover:bg-[#dfddd6] transition-colors active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 text-[#2f6619]" strokeWidth={1.5} />
                  <span>{siteConfig.location.displayPhone}</span>
                </a>
              </div>
            </m.div>
          </div>

          {/* Chapters 03 & 04 — Right Landed Specs + Live 11x23 BookMyCabin Seat Layout */}
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-start lg:items-center justify-center lg:justify-end px-4 pt-4 sm:px-6 lg:px-8 lg:pt-0">
            <m.div
              style={{ opacity: chRightOpacity, y: chRightY, pointerEvents: chRightPE }}
              className="w-full lg:w-[46%] max-w-[600px] lg:max-w-[540px] space-y-2.5 sm:space-y-3 lg:space-y-3.5 will-change-[transform,opacity]"
            >
              <div className="space-y-1">
                <h2 className="text-[24px] sm:text-[30px] lg:text-[36px] font-normal tracking-[-0.025em] leading-[1.08] text-[#1f1b16]">
                  Pick your cabin number online
                </h2>
              </div>

              <div className="flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 text-[11px] sm:text-[12px] font-mono text-[#564e44] tabular-nums">
                <span>AC 8:30 AM–9:30 PM</span>
                <span aria-hidden="true">·</span>
                <span>Warm desk light</span>
                <span aria-hidden="true">·</span>
                <span>Fiber Wi-Fi</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="hidden sm:inline">Quiet upper floor</span>
              </div>

              <div className="sm:hidden pt-0.5">
                <SeatStatusBadge summary={seatSummary} tone="light" />
              </div>

              <div className="hidden sm:block">
                {shouldMountSeatMap || seatLayout ? (
                  <BookMyCabinSeatMap initialLayout={seatLayout} />
                ) : (
                  <div className="min-h-[196px] rounded-xl border border-[#1f1b16]/[0.1] bg-[#f7f4ee]/90 p-4 text-xs font-mono text-[#564e44]">
                    Live 130-cabin BookMyCabin floor plan loads as you scroll.
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5 text-xs sm:text-sm tabular-nums">
                <span className="font-mono text-[#564e44]">
                  ₹800/mo (4h) · ₹1,600/mo (3-mo) · ₹1,800/mo
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={siteConfig.urls.bookMyCabin.branchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-lg bg-[#1f1b16] px-4 text-xs sm:text-sm font-medium text-[#f2efe8] hover:bg-[#332c24] transition-colors active:scale-[0.98]"
                  >
                    <span>Book seat</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                  <a
                    href="#plans"
                    className="inline-flex h-9 sm:h-10 items-center gap-1 rounded-lg border border-[#1f1b16]/[0.16] bg-[#f7f4ee]/95 px-3 text-xs sm:text-sm font-medium text-[#1f1b16] hover:bg-[#dfddd6] transition-colors"
                  >
                    <span>All plans</span>
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
