"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { MoveHorizontal, Pause, Play, Wifi, QrCode } from "lucide-react";

interface PrintStep {
  id: number;
  title: string;
  detail: string;
  screen: string;
  alt: string;
}

const PRINT_STEPS: PrintStep[] = [
  {
    id: 1,
    title: "Connect & Scan",
    detail: "Join Resilience Wi-Fi and scan the station QR code.",
    screen: "/frames/printing/step-01.jpg",
    alt: "Scan to Print QR poster on Konica Minolta print station",
  },
  {
    id: 2,
    title: "Upload Files",
    detail: "Enter seat number and upload PDF or JPEG files.",
    screen: "/frames/printing/step-02.jpg",
    alt: "Upload PDFs or JPEGs screen on Resilience print station",
  },
  {
    id: 3,
    title: "Set Layout",
    detail: "Pick copies, duplex/simplex, A4 orientation & preview.",
    screen: "/frames/printing/step-03.jpg",
    alt: "Print layout settings with double-sided and A4 options",
  },
  {
    id: 4,
    title: "Pay & Print",
    detail: "Pay via UPI — prints automatically on bizhub 195.",
    screen: "/frames/printing/step-04.jpg",
    alt: "Print batch checkout and automatic print release screen",
  },
];

export default function QrPrintExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastUserTouchRef = useRef<number>(0);
  const swipeStartXRef = useRef<number | null>(null);

  const [activeStep, setActiveStep] = useState<number>(1);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [duplex, setDuplex] = useState<boolean>(true);
  const [pages, setPages] = useState<number>(40);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest <= 0.02 || latest >= 0.98) return;
    const step = Math.min(4, Math.max(1, Math.floor(latest * 4) + 1));
    setActiveStep(step);
    lastUserTouchRef.current = Date.now();
  });

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      if (Date.now() - lastUserTouchRef.current < 3500) return;
      setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 2600);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const selectStep = (step: number) => {
    lastUserTouchRef.current = Date.now();
    setActiveStep(step);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const dx = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) > 36) {
      if (dx < 0) {
        selectStep(activeStep >= 4 ? 1 : activeStep + 1);
      } else {
        selectStep(activeStep <= 1 ? 4 : activeStep - 1);
      }
    }
  };

  const current = PRINT_STEPS.find((s) => s.id === activeStep) ?? PRINT_STEPS[0];
  const isBulk = pages > 20;
  const ratePerPage = isBulk ? (duplex ? 0.85 : 1.5) : duplex ? 2.0 : 3.0;
  const totalPrice = (pages * ratePerPage).toFixed(2).replace(/\.00$/, "");

  return (
    <section
      id="printing"
      ref={containerRef}
      className="scroll-mt-16 relative lg:h-[135vh] border-t border-white/[0.08]"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100vh-4rem)] flex items-center py-10 lg:py-8">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 grid gap-6 lg:gap-8 lg:grid-cols-12 items-center">
          {/* Left: Pre-Mounted 9:16 Phone Screen Frame (zero remount image churn) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              className="relative w-[clamp(214px,28vh,268px)] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#111318] shadow-2xl select-none cursor-grab active:cursor-grabbing touch-pan-y"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2 bg-[#0b0c10]">
                <span className="text-[11px] font-mono text-emerald-400 truncate pr-2">
                  Step 0{current.id} · {current.title}
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-mono text-white/60 hover:text-white border border-white/[0.1] shrink-0"
                  aria-label={autoPlay ? "Pause auto cycle" : "Play auto cycle"}
                >
                  {autoPlay ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
                  <span>{autoPlay ? "Auto" : "Paused"}</span>
                </button>
              </div>

              <div className="relative aspect-[9/16] w-full bg-[#0d0f14] overflow-hidden">
                {PRINT_STEPS.map((step) => {
                  const isVisible = activeStep === step.id;
                  return (
                    <div
                      key={step.id}
                      aria-hidden={!isVisible}
                      className={`absolute inset-0 transition-[opacity,transform] duration-200 ease-out ${
                        isVisible
                          ? "opacity-100 translate-x-0 pointer-events-auto"
                          : "opacity-0 translate-x-2 pointer-events-none"
                      }`}
                    >
                      {step.id === 1 ? (
                        <div className="h-full w-full flex flex-col justify-between p-3.5 bg-[#0d0f14]">
                          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#14171f] px-3 py-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                              <Wifi className="h-3.5 w-3.5" />
                              <span>Resilience 5G Wi-Fi</span>
                            </span>
                            <span className="text-[10px] font-mono text-white/45">LAN</span>
                          </div>

                          <div className="relative my-2.5 flex-1 w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#bfc0c2]">
                            <Image
                              src={step.screen}
                              alt={step.alt}
                              fill
                              sizes="240px"
                              className="object-contain"
                              priority
                            />
                          </div>

                          <div className="rounded-lg border border-white/[0.08] bg-[#14171f] px-3 py-2 flex items-center justify-between text-[11px]">
                            <span className="inline-flex items-center gap-1.5 text-white/80">
                              <QrCode className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                              <span>Scan station QR</span>
                            </span>
                            <span className="font-mono text-emerald-400">From ₹0.85/pg</span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-full w-full bg-[#f5f6f4]">
                          <Image
                            src={step.screen}
                            alt={step.alt}
                            fill
                            sizes="270px"
                            className="object-contain object-top"
                            priority
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-white/[0.08] bg-[#0b0c10] px-3 py-2 flex items-center justify-between gap-2 text-[10px] font-mono text-white/50">
                <span className="inline-flex items-center gap-1">
                  <MoveHorizontal className="h-3 w-3 text-emerald-400" />
                  <span>Swipe steps</span>
                </span>
                <span>bizhub 195</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Step Pills (instant CSS active transitions) + Cost Estimator */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <div>
              <span className="text-xs font-medium text-white/50">
                QR Self-Print · Most affordable in the region
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
                Scan, upload &amp; print from ₹0.85/page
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
                    className={`relative rounded-lg border p-2.5 sm:p-3 text-left overflow-hidden transition-colors duration-200 ${
                      isActive
                        ? "border-emerald-500/45 bg-emerald-500/[0.08]"
                        : "border-white/[0.08] bg-[#111318] hover:border-white/20"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-0.5 transition-colors duration-200 ${
                        isActive ? "bg-emerald-400" : "bg-transparent"
                      }`}
                    />
                    <div className="relative">
                      <span
                        className={`block text-[10px] font-mono ${
                          isActive ? "text-emerald-400" : "text-white/45"
                        }`}
                      >
                        0{s.id}
                      </span>
                      <span className="block text-xs font-semibold text-white/95 mt-0.5">
                        {s.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="rounded-lg border border-white/[0.08] bg-[#111318] px-3.5 py-2.5 text-xs sm:text-sm text-white/80 transition-opacity duration-200">
              <span className="font-mono text-emerald-400 mr-2">0{current.id}.</span>
              {current.detail}
            </p>

            {/* Compact Live Print Cost Estimator */}
            <div className="rounded-xl border border-white/[0.08] bg-[#111318] p-3.5 sm:p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/90">Print Cost Estimator</span>
                <span className="text-[11px] font-mono text-emerald-400">
                  From ₹0.85/page
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDuplex(true)}
                  className={`rounded-lg border py-2 px-3 text-xs font-medium transition-colors ${
                    duplex
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-white/[0.08] bg-white/[0.02] text-white/65 hover:text-white"
                  }`}
                >
                  Double-Sided (Duplex)
                </button>
                <button
                  type="button"
                  onClick={() => setDuplex(false)}
                  className={`rounded-lg border py-2 px-3 text-xs font-medium transition-colors ${
                    !duplex
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-white/[0.08] bg-white/[0.02] text-white/65 hover:text-white"
                  }`}
                >
                  Single-Sided (Simplex)
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Pages</span>
                  <span className="font-mono text-white font-semibold tabular-nums">
                    {pages} pages
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={200}
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  aria-label="Number of pages"
                  className="w-full accent-emerald-400 cursor-pointer h-1.5"
                />
                <div className="flex gap-2 pt-1">
                  {[10, 25, 50, 100].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPages(preset)}
                      className={`rounded border px-2.5 py-0.5 text-[11px] font-mono transition-colors ${
                        pages === preset
                          ? "border-white/30 bg-white/10 text-white"
                          : "border-white/[0.08] text-white/55 hover:text-white"
                      }`}
                    >
                      {preset}p
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-3 flex items-baseline justify-between">
                <div>
                  <span className="block text-[11px] text-white/50">
                    {isBulk ? "Bulk rate (>20 pages)" : "Standard rate (≤20 pages)"}
                  </span>
                  <span className="text-xs font-mono text-emerald-400">
                    ₹{ratePerPage.toFixed(2)} / page
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-white/50">Estimated Total</span>
                  <span className="text-2xl font-mono font-semibold text-white tabular-nums">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
