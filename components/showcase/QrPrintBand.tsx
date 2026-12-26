"use client";

import React, { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { MoveHorizontal, Pause, Play, QrCode, Wifi } from "lucide-react";

const PRINT_STEPS = [
  {
    id: 1,
    title: "Connect & scan",
    detail: "Join Resilience Wi-Fi and scan the QR code at the Konica Minolta station.",
    screen: "/frames/printing/step-01.jpg",
    alt: "Scan to Print QR poster on Konica Minolta print station",
  },
  {
    id: 2,
    title: "Upload files",
    detail: "Enter your cabin number and upload PDF or JPEG files from your phone.",
    screen: "/frames/printing/step-02.jpg",
    alt: "Upload PDFs or JPEGs screen on Resilience print station",
  },
  {
    id: 3,
    title: "Set layout",
    detail: "Choose copies, duplex or simplex, A4 orientation, and preview before paying.",
    screen: "/frames/printing/step-03.jpg",
    alt: "Print layout settings with double-sided and A4 options",
  },
  {
    id: 4,
    title: "Pay & collect",
    detail: "Complete UPI checkout — pages release automatically on the bizhub 195.",
    screen: "/frames/printing/step-04.jpg",
    alt: "Print batch checkout and automatic print release screen",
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
    if (latest <= 0.03 || latest >= 0.97) return;
    const step = Math.min(4, Math.max(1, Math.floor(latest * 4) + 1));
    setActiveStep((prev) => (prev === step ? prev : step));
    lastTouchRef.current = Date.now();
  });

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      if (Date.now() - lastTouchRef.current < 3000) return;
      setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 2600);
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
      className="scroll-mt-16 relative lg:h-[145vh] bg-[#12110f] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex items-center py-16 lg:py-8">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          {/* Left: Phone step preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="w-[clamp(230px,30vh,284px)] overflow-hidden rounded-2xl border border-[#efe9de]/[0.12] bg-[#1c1a18] select-none cursor-grab active:cursor-grabbing touch-pan-y"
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
                      ? activeStep >= 4
                        ? 1
                        : activeStep + 1
                      : activeStep <= 1
                        ? 4
                        : activeStep - 1
                  );
                }
              }}
            >
              <div className="flex items-center justify-between border-b border-[#efe9de]/[0.08] px-3.5 py-2.5 bg-[#161513]">
                <span className="text-[12px] font-mono text-[#72be59] tabular-nums truncate pr-2">
                  0{current.id} · {current.title}
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#efe9de]/[0.12] px-2 py-0.5 text-[11px] font-mono text-[#b4ac9f] hover:text-[#efe9de] shrink-0"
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

              <div className="relative aspect-[9/16] w-full bg-[#161513] overflow-hidden">
                {PRINT_STEPS.map((step) => {
                  const isVisible = activeStep === step.id;
                  return (
                    <div
                      key={step.id}
                      aria-hidden={!isVisible}
                      className={`absolute inset-0 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isVisible
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 translate-x-2 pointer-events-none"
                      }`}
                    >
                      {step.id === 1 ? (
                        <div className="h-full w-full flex flex-col justify-between p-4 bg-[#161513]">
                          <div className="flex items-center justify-between rounded-lg border border-[#efe9de]/[0.08] bg-[#1c1a18] px-3 py-2 text-[11px] font-mono">
                            <span className="inline-flex items-center gap-1.5 text-[#72be59]">
                              <Wifi className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>Resilience 5G Wi-Fi</span>
                            </span>
                            <span className="text-[#8f877b]">LAN</span>
                          </div>
                          <div className="relative my-3 flex-1 w-full overflow-hidden rounded-xl border border-[#efe9de]/[0.1] bg-[#c7c5c0]">
                            {imagesReady && (
                              <NextImage
                                src={step.screen}
                                alt={step.alt}
                                fill
                                sizes="260px"
                                className="object-contain"
                              />
                            )}
                          </div>
                          <div className="flex items-center justify-between rounded-lg border border-[#efe9de]/[0.08] bg-[#1c1a18] px-3 py-2 text-[11px] font-mono">
                            <span className="inline-flex items-center gap-1.5 text-[#efe9de]">
                              <QrCode className="h-3.5 w-3.5 text-[#72be59]" strokeWidth={1.5} />
                              <span>Scan station QR</span>
                            </span>
                            <span className="text-[#72be59] tabular-nums">₹0.85/pg</span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-full w-full bg-[#f5f3ee]">
                          {imagesReady && (
                            <NextImage
                              src={step.screen}
                              alt={step.alt}
                              fill
                              sizes="284px"
                              className="object-contain object-top"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-[#efe9de]/[0.08] bg-[#161513] px-3.5 py-2 flex items-center justify-between text-[11px] font-mono text-[#8f877b]">
                <span className="inline-flex items-center gap-1.5">
                  <MoveHorizontal className="h-3 w-3 text-[#72be59]" strokeWidth={1.5} />
                  <span>Swipe steps</span>
                </span>
                <span>bizhub 195</span>
              </div>
            </div>
          </div>

          {/* Right: Step picker + Cost estimator */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-[12px] font-mono text-[#72be59]">
                QR self-print · Konica Minolta bizhub 195
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Scan, upload, and print from ₹0.85/page
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRINT_STEPS.map((s) => {
                const isActive = activeStep === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectStep(s.id)}
                    className={`rounded-lg border p-3 text-left transition-colors duration-150 ${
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
                    <span className="mt-1 block text-xs font-medium text-[#efe9de]">
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="border-l-2 border-[#72be59] pl-4 text-sm text-[#b4ac9f] leading-relaxed">
              {current.detail}
            </p>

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
                  <p className="text-3xl font-medium text-[#efe9de] tabular-nums">
                    ₹{totalPrice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
