"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import NextImage from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight, MessageCircle, MoveHorizontal, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { ReviewStats } from "@/lib/schema";
import LiveSeatAvailabilityBadge from "@/components/LiveSeatAvailabilityBadge";

const TOTAL_FRAMES = 80;

const getFrameUrl = (index: number): string => {
  const paddedIndex = String(index + 1).padStart(3, "0");
  return `/resil-animation/ezgif-frame-${paddedIndex}.jpg`;
};

export default function CabinScrollExperience({
  reviewStats,
}: {
  reviewStats?: ReviewStats;
}) {
  const rating = reviewStats?.rating ?? siteConfig.location.telemetry.rating;
  const reviewCount =
    reviewStats?.reviewCount ?? siteConfig.location.telemetry.reviewCount;
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const bgColorsRef = useRef<(string | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const canvasBgRef = useRef<string>("rgb(239, 239, 237)");
  const currentDrawnFrameRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const canvasDimsRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });
  const dragStateRef = useRef<{ active: boolean; startX: number; startFrame: number }>({
    active: false,
    startX: 0,
    startFrame: 0,
  });
  const manualModeRef = useRef(false);
  const lastScrollValRef = useRef(0);
  const activePhaseRef = useRef(0);

  const [activePhase, setActivePhase] = useState<number>(0);
  const [isManualMode, setIsManualMode] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 38,
    mass: 0.25,
    restDelta: 0.0005,
  });

  const sampleEdgeColor = (img: HTMLImageElement): string => {
    try {
      const offscreen = document.createElement("canvas");
      offscreen.width = 1;
      offscreen.height = 1;
      const oCtx = offscreen.getContext("2d");
      if (oCtx) {
        const y = Math.round((img.naturalHeight || 1920) * 0.5);
        oCtx.drawImage(img, 8, y, 1, 1, 0, 0, 1, 1);
        const [r, g, b] = oCtx.getImageData(0, 0, 1, 1).data;
        return `rgb(${r}, ${g}, ${b})`;
      }
    } catch {
      // ignore
    }
    return "rgb(239, 239, 237)";
  };

  // Stable callback with zero state dependencies so frame loader never resets
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let image = imagesRef.current[frameIndex];
    if (!image || !image.complete) {
      let bestDist = Infinity;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const candidate = imagesRef.current[i];
        if (candidate && candidate.complete) {
          const dist = Math.abs(i - frameIndex);
          if (dist < bestDist) {
            bestDist = dist;
            image = candidate;
          }
        }
      }
    }

    if (!image || !image.complete) return;

    // Keep background steady from Frame 0 to prevent per-frame brightness flicker
    const frameBg = canvasBgRef.current;
    const transparentBg = frameBg.replace("rgb(", "rgba(").replace(")", ", 0)");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth || window.innerWidth));
    const height = Math.max(1, Math.round(canvas.clientHeight || window.innerHeight));

    const prevDims = canvasDimsRef.current;
    if (
      Math.abs(prevDims.w - width) > 2 ||
      Math.abs(prevDims.h - height) > 2 ||
      prevDims.dpr !== dpr ||
      canvas.width === 0
    ) {
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvasDimsRef.current = { w: width, h: height, dpr };
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = frameBg;
    ctx.fillRect(0, 0, width, height);

    const imgWidth = image.naturalWidth || 1080;
    const imgHeight = image.naturalHeight || 1920;
    const imgRatio = imgWidth / imgHeight;
    const viewRatio = width / height;

    let renderW: number;
    let renderH: number;

    if (viewRatio > imgRatio) {
      renderH = height;
      renderW = height * imgRatio;
    } else {
      renderW = width;
      renderH = width / imgRatio;
    }

    const offsetX = (width - renderW) / 2;
    const offsetY = (height - renderH) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, offsetX, offsetY, renderW, renderH);

    // Feather left & right edges smoothly into viewport background
    const feather = Math.max(24, renderW * 0.12);
    const leftGrad = ctx.createLinearGradient(offsetX, 0, offsetX + feather, 0);
    leftGrad.addColorStop(0, frameBg);
    leftGrad.addColorStop(1, transparentBg);
    ctx.fillStyle = leftGrad;
    ctx.fillRect(offsetX, offsetY, feather, renderH);

    const rightGrad = ctx.createLinearGradient(
      offsetX + renderW - feather,
      0,
      offsetX + renderW,
      0
    );
    rightGrad.addColorStop(0, transparentBg);
    rightGrad.addColorStop(1, frameBg);
    ctx.fillStyle = rightGrad;
    ctx.fillRect(offsetX + renderW - feather, offsetY, feather, renderH);

    ctx.restore();
    currentDrawnFrameRef.current = frameIndex;
  }, []);

  useEffect(() => {
    let mounted = true;
    let idleHandle: number | null = null;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navWithConn = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const saveData = Boolean(navWithConn.connection?.saveData);

    const frame0 = new Image();
    frame0.src = getFrameUrl(0);
    frame0.onload = () => {
      if (!mounted) return;
      imagesRef.current[0] = frame0;
      const c0 = sampleEdgeColor(frame0);
      bgColorsRef.current[0] = c0;
      canvasBgRef.current = c0;
      if (containerRef.current) {
        containerRef.current.style.backgroundColor = c0;
      }
      requestAnimationFrame(() => drawFrame(0));

      // Respect reduced motion / data saver by skipping 79-frame eager preload
      if (prefersReducedMotion || saveData) return;

      let currentIdx = 1;
      const batchSize = 8;

      const loadNextBatch = () => {
        if (!mounted || currentIdx >= TOTAL_FRAMES) return;
        const end = Math.min(TOTAL_FRAMES, currentIdx + batchSize);
        for (let i = currentIdx; i < end; i++) {
          const targetIndex = i;
          const img = new Image();
          img.src = getFrameUrl(targetIndex);
          img.onload = () => {
            if (!mounted) return;
            imagesRef.current[targetIndex] = img;
            if (typeof img.decode === "function") {
              img.decode().catch(() => {});
            }
          };
        }
        currentIdx = end;
        if (currentIdx < TOTAL_FRAMES) {
          timeoutHandle = setTimeout(loadNextBatch, 40);
        }
      };

      const startPreload = () => {
        if (mounted) loadNextBatch();
      };

      if (typeof window !== "undefined" && "requestIdleCallback" in window) {
        idleHandle = (
          window as Window & {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
          }
        ).requestIdleCallback(startPreload, { timeout: 1200 });
      } else {
        timeoutHandle = setTimeout(startPreload, 200);
      }
    };

    return () => {
      mounted = false;
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      if (timeoutHandle) clearTimeout(timeoutHandle);
      if (
        idleHandle !== null &&
        typeof window !== "undefined" &&
        "cancelIdleCallback" in window
      ) {
        (
          window as Window & { cancelIdleCallback: (id: number) => void }
        ).cancelIdleCallback(idleHandle);
      }
    };
  }, [drawFrame]);

  useEffect(() => {
    const onResize = () => {
      drawFrame(currentDrawnFrameRef.current);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [drawFrame]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (Math.abs(latest - lastScrollValRef.current) > 0.003) {
      if (manualModeRef.current) {
        manualModeRef.current = false;
        setIsManualMode(false);
      }
      lastScrollValRef.current = latest;
    }

    if (manualModeRef.current) return;

    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1)))
    );
    if (frameIndex !== currentDrawnFrameRef.current) {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
    }

    const nextPhase =
      latest < 0.18 ? 0 : latest < 0.45 ? 1 : latest < 0.72 ? 2 : 3;
    if (nextPhase !== activePhaseRef.current) {
      activePhaseRef.current = nextPhase;
      setActivePhase(nextPhase);
    }
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startFrame: currentDrawnFrameRef.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 4 && !manualModeRef.current) {
      manualModeRef.current = true;
      setIsManualMode(true);
    }
    const sensitivity = Math.max(180, window.innerWidth * 0.36);
    const deltaFrames = Math.round((dx / sensitivity) * (TOTAL_FRAMES - 1));
    const nextFrame = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, dragStateRef.current.startFrame + deltaFrames)
    );
    if (nextFrame !== currentDrawnFrameRef.current) {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(() => drawFrame(nextFrame));
      const p = nextFrame / (TOTAL_FRAMES - 1);
      const nextPhase = p < 0.18 ? 0 : p < 0.45 ? 1 : p < 0.72 ? 2 : 3;
      if (nextPhase !== activePhaseRef.current) {
        activePhaseRef.current = nextPhase;
        setActivePhase(nextPhase);
      }
    }
  };

  const onPointerUp = () => {
    dragStateRef.current.active = false;
  };

  return (
    <section
      id="cabin"
      ref={containerRef}
      style={{ backgroundColor: "rgb(239, 239, 237)" }}
      className="scroll-mt-16 relative h-[260vh] w-full select-none"
    >
      <h1 className="sr-only">
        Resilience Reading Room — Private 24/7 AC Study Cabins in Kuravankonam, Thiruvananthapuram
      </h1>
      <div
        className="sticky top-0 flex h-[100svh] sm:h-screen w-full items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* SSR Poster for immediate Hero LCP before canvas hydrates */}
        <NextImage
          src="/resil-animation/ezgif-frame-001.jpg"
          alt="Resilience Reading Room private wooden study cabin in Kuravankonam"
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-contain"
        />
        <canvas ref={canvasRef} className="relative z-10 h-full w-full block" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-b from-transparent to-[#090a0d]" />

        <div className="pointer-events-none absolute top-20 right-4 sm:right-6 z-20 flex items-center gap-2 rounded-full bg-[#0b0c10]/90 px-3 py-1 text-[11px] font-mono text-white/80 border border-white/[0.14] shadow-lg backdrop-blur-sm">
          <MoveHorizontal className="h-3 w-3 text-emerald-400 shrink-0" />
          <span className="hidden sm:inline">
            {isManualMode ? "Swiping cabin · Scroll to resume" : "Scroll or swipe"}
          </span>
          <span className="flex items-center gap-1">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  activePhase === idx ? "w-3.5 bg-emerald-400" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </span>
        </div>

        {/* Discrete Phase Captions (zero semi-transparent ghosting between phases) */}
        <AnimatePresence mode="wait" initial={false}>
          {activePhase === 0 && (
            <motion.div
              key="phase-0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-4 sm:pb-6 text-center"
            >
              <div className="pointer-events-auto max-w-lg w-full rounded-2xl border border-white/[0.14] bg-[#0b0c10] px-5 py-4 shadow-2xl">
                <span className="inline-block text-[11px] font-mono text-emerald-400">
                  India&apos;s First AI Integrated Reading Room · Kuravankonam
                </span>
                <p className="mt-1 text-xl sm:text-3xl font-semibold tracking-tight text-white">
                  Private 24/7 Study Cabins in Kuravankonam
                </p>
                <p className="mt-1 text-xs sm:text-sm text-white/70">
                  130 seats (50–150 cap) · 13h AC · Bookie AI &amp; Bookiementor
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                  <LiveSeatAvailabilityBadge eager />
                  <Link
                    href="/reviews"
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-emerald-300 hover:border-emerald-500/40 hover:text-emerald-200 transition-colors"
                  >
                    <Star className="h-3 w-3 fill-emerald-400 text-emerald-400" />
                    <span>
                      {rating} ({reviewCount} Google reviews)
                    </span>
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={siteConfig.urls.bookMyCabin.branchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
                  >
                    <span>Book Seat</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={siteConfig.urls.whatsapp.chatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                  <span className="text-[11px] font-mono text-white/50 ml-1">
                    Scroll to explore ↓
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activePhase === 1 && (
            <motion.div
              key="phase-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 sm:inset-0 z-20 mx-auto flex max-w-7xl items-end sm:items-center justify-start px-4 pb-5 sm:px-6 lg:px-10 sm:pb-0"
            >
              <div className="max-w-xs lg:max-w-[270px] w-full rounded-xl border border-white/[0.14] bg-[#0b0c10] p-4 shadow-2xl">
                <span className="text-[11px] font-mono text-emerald-400">
                  01 · Acoustic Privacy
                </span>
                <h2 className="mt-1 text-base sm:text-lg font-semibold text-white">
                  Zero peripheral distraction
                </h2>
                <p className="mt-1 text-xs text-white/65 leading-relaxed">
                  Privacy wings and lockable overhead cabinets keep long study sessions calm and organized.
                </p>
              </div>
            </motion.div>
          )}

          {activePhase === 2 && (
            <motion.div
              key="phase-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 sm:inset-0 z-20 mx-auto flex max-w-7xl items-end sm:items-center justify-end px-4 pb-5 sm:px-6 lg:px-10 sm:pb-0"
            >
              <div className="max-w-xs lg:max-w-[270px] w-full rounded-xl border border-white/[0.14] bg-[#0b0c10] p-4 shadow-2xl">
                <span className="text-[11px] font-mono text-emerald-400">
                  02 · Climate &amp; Power
                </span>
                <h2 className="mt-1 text-base sm:text-lg font-semibold text-white">
                  13-hour AC &amp; desk power
                </h2>
                <p className="mt-1 text-xs text-white/65 leading-relaxed">
                  Daily AC (8:30 AM – 9:30 PM), fiber Wi-Fi, 4000K LED bar, and dedicated desk socket.
                </p>
              </div>
            </motion.div>
          )}

          {activePhase === 3 && (
            <motion.div
              key="phase-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-4 sm:pb-6 text-center"
            >
              <div className="pointer-events-auto max-w-md w-full rounded-2xl border border-white/[0.14] bg-[#0b0c10] p-5 shadow-2xl">
                <span className="text-[11px] font-mono text-emerald-400">
                  130 Cabins · BookMyCabin Live Map
                </span>
                <h2 className="mt-1 text-lg sm:text-xl font-semibold text-white">
                  Reserve your cabin from ₹800/mo
                </h2>
                <div className="mt-2.5 flex justify-center">
                  <LiveSeatAvailabilityBadge />
                </div>
                <div className="mt-3.5 flex flex-col sm:flex-row items-center justify-center gap-2">
                  <a
                    href={siteConfig.urls.bookMyCabin.branchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
                  >
                    <span>Open 130-Seat Map</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={siteConfig.urls.whatsapp.chatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.05] px-4 py-2 text-xs font-medium text-white/85 hover:bg-white/[0.1] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{siteConfig.location.displayPhone}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
