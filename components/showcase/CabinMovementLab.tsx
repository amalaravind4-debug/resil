"use client";

import React, { useRef } from "react";
import NextImage from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_ARCHITECTURAL } from "@/components/showcase/tokens";

const DESIGN_PRINCIPLES = [
  {
    code: "01",
    metric: "130",
    label: "Total cabins",
    title: "Small enough to stay quiet",
    detail:
      "Huge halls get noisy the moment people walk in and out. Stopping at 130 seats keeps foot traffic low and the whole floor calm.",
  },
  {
    code: "02",
    metric: "Mid-back",
    label: "Mesh chair",
    title: "Built for upright reading",
    detail:
      "Breathable mesh chairs support your lower back through long study sessions instead of pushing your neck forward with bulky headrests.",
  },
  {
    code: "03",
    metric: "Recline",
    label: "Space behind",
    title: "Room to lean back and rest",
    detail:
      "Every cabin leaves comfortable space behind the chair so you can stretch back and recharge for a few minutes between chapters.",
  },
  {
    code: "04",
    metric: "Upper",
    label: "Floor level",
    title: "Away from street bustle",
    detail:
      "Being above Market Road naturally keeps street noise out and makes it easier to stay seated through longer study blocks.",
  },
];

/**
 * Architectural philosophy section replacing the generic cutaway box / dev card.
 * Grounded purely in verified Resilience Reading Room engineering decisions.
 */
export default function CabinMovementLab() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.07, 1.0, 1.04]);

  return (
    <section
      id="compare"
      ref={sectionRef}
      className="scroll-mt-16 overflow-x-clip bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 space-y-14">
        <div className="grid gap-10 lg:grid-cols-12 items-end">
          <m.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-7 space-y-3 will-change-[transform,opacity]"
          >
            <p className="text-[12px] font-mono text-[#72be59]">
              Thoughtful floor design · Kuravankonam
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.08] text-[#efe9de]">
              Why we built just 130 cabins
            </h2>
          </m.div>
          <m.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5 space-y-4 will-change-[transform,opacity]"
          >
            <p className="text-sm sm:text-base text-[#b4ac9f] leading-relaxed">
              Most study halls pack in as many desks as the room can hold. We kept Resilience calm and uncrowded so you can actually study undisturbed for ten hours a day.
            </p>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1.5 text-sm text-[#72be59] hover:text-[#8fd178] transition-colors"
            >
              <span>See all facilities</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </m.div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Quiet dark-framed real on-site interior photograph sliding in from the left */}
          <m.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#efe9de]/[0.08] bg-[#12110f] will-change-[transform,opacity]"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/5] w-full overflow-hidden bg-[#12110f]">
              <m.div
                style={{ scale: photoScale }}
                className="relative h-full w-full will-change-transform"
              >
                <NextImage
                  src="/gallery/resilience-cabins-side-perspective.jpg"
                  alt="Row of Resilience Reading Room walnut study cabins with curved acoustic side wings and numbered seats"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </m.div>
            </div>
          </m.div>

          {/* Four architectural rules sliding in sequentially from the right */}
          <div className="lg:col-span-7 divide-y divide-[#efe9de]/[0.08] border-t border-b border-[#efe9de]/[0.08]">
            {DESIGN_PRINCIPLES.map((item, idx) => (
              <m.div
                key={item.code}
                initial={{ opacity: 0, x: 44 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(idx * 0.07, 0.28),
                  ease: EASE_ARCHITECTURAL,
                }}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline will-change-[transform,opacity]"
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
