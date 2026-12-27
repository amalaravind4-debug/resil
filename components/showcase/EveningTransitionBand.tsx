"use client";

import React, { useRef } from "react";
import NextImage from "next/image";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { SHOWCASE_MEDIA } from "@/components/showcase/tokens";

interface EveningTransitionBandProps {
  videoSrc?: string | null;
}

/**
 * Full-bleed architectural bridge carrying the page from warm studio paper
 * (#f2efe8) into the evening study hall espresso-charcoal ramp (#161513).
 * Critically-damped spring drives compositor-only transform + opacity.
 */
export default function EveningTransitionBand({
  videoSrc = SHOWCASE_MEDIA.videos.eveningGlide,
}: EveningTransitionBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    mass: 0.3,
    restDelta: 0.0005,
  });

  const mediaScale = useTransform(smoothScroll, [0, 0.5, 1], [1.07, 1.0, 1.03]);
  const copyOpacity = useTransform(smoothScroll, [0.16, 0.42, 0.85, 1], [0.25, 1, 1, 0.7]);
  const copyY = useTransform(smoothScroll, [0.16, 0.45], [22, 0]);
  const ruleScaleY = useTransform(smoothScroll, [0.14, 0.74], [0.12, 1]);

  return (
    <section
      id="evening-threshold"
      ref={sectionRef}
      className="relative w-full bg-[#161513] overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 sm:h-40 bg-gradient-to-b from-[#eae8e3] via-[#eae8e3]/55 to-transparent"
      />

      <div className="relative h-[58svh] min-h-[380px] lg:h-[80svh] lg:min-h-[540px] max-h-[840px] w-full overflow-hidden">
        <m.div
          style={{ scale: mediaScale }}
          className="absolute inset-0 will-change-transform [backface-visibility:hidden]"
        >
          {videoSrc ? (
            <video
              src={videoSrc}
              poster={SHOWCASE_MEDIA.evening}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <NextImage
              src={SHOWCASE_MEDIA.evening}
              alt="Quiet aisle of warmly lit walnut study cabins at Resilience Reading Room during evening hours"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          )}
        </m.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161513]/85 via-[#161513]/40 to-[#161513]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-[#161513]"
        />

        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-end px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <m.div
            style={{
              opacity: copyOpacity,
              y: copyY,
            }}
            className="flex items-stretch gap-5 max-w-xl"
          >
            <div className="hidden sm:block w-px bg-[#efe9de]/20 overflow-hidden shrink-0">
              <m.div
                style={{
                  scaleY: ruleScaleY,
                  transformOrigin: "top",
                }}
                className="h-full w-full bg-[#72be59]"
              />
            </div>

            <div className="space-y-3">
              <p className="text-[12px] font-mono text-[#72be59] tabular-nums">
                Open 24/7 · 13-hour split AC
              </p>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.06] text-[#efe9de]">
                Quiet from early morning through midnight
              </h2>
              <p className="text-sm sm:text-base text-[#b4ac9f] leading-relaxed max-w-md">
                Cool through Trivandrum afternoons and peaceful late into the night — 130 private wooden cabins designed for long exam days.
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
