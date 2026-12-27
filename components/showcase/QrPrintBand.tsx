"use client";

import React, { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { MoveHorizontal, Pause, Play } from "lucide-react";
import { EASE_ARCHITECTURAL } from "@/components/showcase/tokens";

const PRINT_STEPS = [
  {
    id: 1,
    title: "Scan station QR",
    detail:
      "Connect to Resilience 5G Wi-Fi and scan the tabletop QR card beside the Konica Minolta bizhub 195.",
    screen: "/showcase/printing/step-01-scan-qr.webp",
    alt: "Smartphone camera scanning the Resilience Reading Room Scan to Print QR card beside the Konica Minolta bizhub 195 printer",
  },
  {
    id: 2,
    title: "Upload & set layout",
    detail:
      "Enter your cabin number, upload PDF or JPEG study notes, and choose copies, double-sided, and A4 portrait settings.",
    screen: "/showcase/printing/step-02-upload-settings.webp",
    alt: "Konica Minolta bizhub 195 Print Station mobile interface showing PDF upload and double-sided A4 layout settings",
  },
  {
    id: 3,
    title: "Pay & auto-print",
    detail:
      "Review your live sheet quote and complete UPI checkout — pages release automatically on the bizhub 195.",
    screen: "/showcase/printing/step-03-pay-collect.webp",
    alt: "Konica Minolta bizhub 195 Print Batch checkout interface with Razorpay UPI payment and automatic print release",
  },
];

export default function QrPrintBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const lastTouchRef = useRef<number>(0);
  const swipeStartRef = useRef<number | null>(null);

  const [activeStep, setActiveStep] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [duplex, setDuplex] = useState(true);
  const [pages, setPages] = useState(40);
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setImagesReady(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImagesReady(true);
          obs.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest <= 0.04 || latest >= 0.96) return;
    const step = Math.min(PRINT_STEPS.length, Math.max(1, Math.floor(latest * PRINT_STEPS.length) + 1));
    setActiveStep((prev) => (prev === step ? prev : step));
    lastTouchRef.current = Date.now();
  });

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      if (Date.now() - lastTouchRef.current < 3200) return;
      setActiveStep((prev) => (prev >= PRINT_STEPS.length ? 1 : prev + 1));
    }, 2900);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const selectStep = (step: number) => {
    lastTouchRef.current = Date.now();
    setActiveStep(step);
  };

  const current = PRINT_STEPS.find((s) => s.id === activeStep) ?? PRINT_STEPS[0];
  const isBulk = pages > 20;
  const ratePerPage = isBulk ? (duplex ? 0.85 : 1.5) : duplex ? 2.0 : 3.0;
  const totalPrice = (pages * ratePerPage).toFixed(2).replace(/\.00$/, "");

  return (
    <section
      id="printing"
      ref={sectionRef}
      className="scroll-mt-16 relative overflow-x-clip lg:h-[145vh] bg-[#12110f] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex items-center py-16 lg:py-8">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          {/* Left: Sleek Espresso Phone Frame with Directional Sliding Print Station Screens */}
          <m.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5 flex justify-center will-change-[transform,opacity]"
          >
            <div
              className="w-[clamp(242px,31vh,296px)] overflow-hidden rounded-2xl border border-[#efe9de]/[0.14] bg-[#1c1a18] select-none cursor-grab active:cursor-grabbing touch-pan-y shadow-[0_24px_56px_-24px_rgba(0,0,0,0.72)]"
              onPointerDown={(e) => {
                swipeStartRef.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (swipeStartRef.current === null) return;
                const dx = e.clientX - swipeStartRef.current;
                swipeStartRef.current = null;
                if (Math.abs(dx) > 36) {
                  selectStep(
                    dx < 0
                      ? activeStep >= PRINT_STEPS.length
                        ? 1
                        : activeStep + 1
                      : activeStep <= 1
                        ? PRINT_STEPS.length
                        : activeStep - 1
                  );
                }
              }}
            >
              {/* Frame Header */}
              <div className="flex items-center justify-between border-b border-[#efe9de]/[0.08] px-3.5 py-2.5 bg-[#161513]">
                <span className="text-[12px] font-mono text-[#72be59] tabular-nums truncate pr-2">
                  0{current.id} · {current.title}
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#efe9de]/[0.12] px-2 py-0.5 text-[11px] font-mono text-[#b4ac9f] hover:text-[#efe9de] transition-colors shrink-0"
                >
                  {autoPlay ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={1.5} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" strokeWidth={1.5} />
                      <span>Auto</span>
                    </>
                  )}
                </button>
              </div>

              {/* 3-Segment Quiet Step Progress Rail */}
              <div className="grid grid-cols-3 gap-1 bg-[#161513] px-3.5 pb-2">
                {PRINT_STEPS.map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    aria-label={`View step 0${step.id}: ${step.title}`}
                    onClick={() => selectStep(step.id)}
                    className={`h-[3px] rounded-full transition-colors duration-200 ${
                      activeStep === step.id
                        ? "bg-[#72be59]"
                        : step.id < activeStep
                          ? "bg-[#72be59]/45"
                          : "bg-[#efe9de]/[0.12]"
                    }`}
                  />
                ))}
              </div>

              {/* Full-Bleed 9:16 Sliding Screen Viewport */}
              <div className="relative aspect-[9/16] w-full bg-[#161513] overflow-hidden">
                {PRINT_STEPS.map((step) => {
                  const offset = step.id - activeStep;
                  const isVisible = offset === 0;
                  const slideClass =
                    offset === 0
                      ? "opacity-100 translate-x-0 scale-100 z-10"
                      : offset < 0
                        ? "opacity-0 -translate-x-5 scale-[0.985] pointer-events-none z-0"
                        : "opacity-0 translate-x-5 scale-[0.985] pointer-events-none z-0";
                  return (
                    <div
                      key={step.id}
                      aria-hidden={!isVisible}
                      className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${slideClass}`}
                    >
                      {imagesReady && (
                        <NextImage
                          src={step.screen}
                          alt={step.alt}
                          fill
                          loading="eager"
                          sizes="296px"
                          className="object-cover object-top"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Frame Footer */}
              <div className="border-t border-[#efe9de]/[0.08] bg-[#161513] px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] font-mono text-[#8f877b] tabular-nums">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <MoveHorizontal className="h-3 w-3 text-[#72be59]" strokeWidth={1.5} />
                  <span>Swipe</span>
                </span>
                <span className="truncate">0{activeStep}/0{PRINT_STEPS.length} · bizhub 195</span>
              </div>
            </div>
          </m.div>

          {/* Right: 3-Step Selector + Cost Estimator */}
          <m.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, delay: 0.06, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-7 space-y-6 will-change-[transform,opacity]"
          >
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                QR self-print · Konica Minolta bizhub 195
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Scan, upload, and print from ₹0.85/page
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PRINT_STEPS.map((s) => {
                const isActive = activeStep === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectStep(s.id)}
                    className={`rounded-lg border p-3.5 text-left transition-colors duration-150 ${
                      isActive
                        ? "border-[#72be59]/50 bg-[#25221e]"
                        : "border-[#efe9de]/[0.08] bg-[#1c1a18] hover:border-[#efe9de]/[0.18]"
                    }`}
                  >
                    <span
                      className={`block text-[11px] font-mono tabular-nums ${
                        isActive ? "text-[#72be59]" : "text-[#8f877b]"
                      }`}
                    >
                      0{s.id}
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-medium text-[#efe9de]">
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <m.p
              key={current.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
              className="border-l-2 border-[#72be59] pl-4 text-sm text-[#b4ac9f] leading-relaxed"
            >
              {current.detail}
            </m.p>

            {/* Clean Espresso Print Cost Estimator */}
            <div className="rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-6 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-medium text-[#efe9de]">
                  Print cost estimator
                </h3>
                <span className="text-[12px] font-mono text-[#72be59] tabular-nums">
                  From ₹0.85 / page
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDuplex(true)}
                  className={`h-10 rounded-lg border text-xs font-medium transition-colors ${
                    duplex
                      ? "border-[#72be59]/50 bg-[#25221e] text-[#efe9de]"
                      : "border-[#efe9de]/[0.08] text-[#8f877b] hover:text-[#efe9de]"
                  }`}
                >
                  Double-sided (duplex)
                </button>
                <button
                  type="button"
                  onClick={() => setDuplex(false)}
                  className={`h-10 rounded-lg border text-xs font-medium transition-colors ${
                    !duplex
                      ? "border-[#72be59]/50 bg-[#25221e] text-[#efe9de]"
                      : "border-[#efe9de]/[0.08] text-[#8f877b] hover:text-[#efe9de]"
                  }`}
                >
                  Single-sided (simplex)
                </button>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#b4ac9f]">Pages</span>
                  <span className="font-mono text-[#efe9de] tabular-nums">
                    {pages} pages
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={200}
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  aria-label="Number of pages to print"
                  className="w-full accent-[#72be59] cursor-pointer h-1.5"
                />
                <div className="flex gap-2">
                  {[10, 25, 50, 100].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPages(preset)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-mono tabular-nums transition-colors ${
                        pages === preset
                          ? "border-[#efe9de]/30 bg-[#25221e] text-[#efe9de]"
                          : "border-[#efe9de]/[0.08] text-[#8f877b] hover:text-[#efe9de]"
                      }`}
                    >
                      {preset}p
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#efe9de]/[0.08] pt-4 flex items-baseline justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-xs text-[#8f877b]">
                    {isBulk ? "Bulk rate (over 20 pages)" : "Standard rate (up to 20 pages)"}
                  </p>
                  <p className="text-xs font-mono text-[#72be59] tabular-nums">
                    ₹{ratePerPage.toFixed(2)} / page
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#8f877b]">Estimated total</p>
                  <m.p
                    key={totalPrice}
                    initial={{ opacity: 0.55, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                    className="text-3xl font-medium text-[#efe9de] tabular-nums"
                  >
                    ₹{totalPrice}
                  </m.p>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
