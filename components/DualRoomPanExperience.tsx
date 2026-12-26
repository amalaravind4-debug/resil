"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  useScroll,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { MoveHorizontal } from "lucide-react";

interface HighlightItem {
  id: string;
  title: string;
  detail: string;
  targetProgress: number;
}

interface RoomCardConfig {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  frameDir: string;
  frameCount: number;
  highlights: HighlightItem[];
}

const ROOMS: RoomCardConfig[] = [
  {
    id: "discussion",
    kicker: "Separated Zone",
    title: "Discussion Room",
    subtitle: "Dedicated router Wi-Fi & table plugs for group study.",
    frameDir: "/frames/discussion",
    frameCount: 45,
    highlights: [
      {
        id: "router",
        title: "Dedicated Router Wi-Fi",
        detail: "Wall-mounted fiber router inside the room.",
        targetProgress: 0.08,
      },
      {
        id: "plugs",
        title: "Table-Side Power Plugs",
        detail: "Wall sockets lined directly along study tables.",
        targetProgress: 0.45,
      },
      {
        id: "tables",
        title: "4-Seat Tables & Fans",
        detail: "Enclosed seating with oscillating fans and CCTV.",
        targetProgress: 0.9,
      },
    ],
  },
  {
    id: "dining",
    kicker: "Closed-Door Zone",
    title: "Dining Space",
    subtitle: "Separate closed-door break room near RO water.",
    frameDir: "/frames/dining",
    frameCount: 45,
    highlights: [
      {
        id: "door",
        title: "Closed-Door Privacy",
        detail: "Keeps food noise and aroma out of cabins.",
        targetProgress: 0.1,
      },
      {
        id: "seating",
        title: "Bench & Stools",
        detail: "Built-in perimeter counter with movable stools.",
        targetProgress: 0.5,
      },
      {
        id: "ventilation",
        title: "Fan & Bright Lighting",
        detail: "Clean tiled space with wall fan and CCTV.",
        targetProgress: 0.9,
      },
    ],
  },
];

function RoomPanCard({
  room,
  scrollProgress,
}: {
  room: RoomCardConfig;
  scrollProgress: MotionValue<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(room.frameCount).fill(null)
  );
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const manualModeRef = useRef(false);
  const lastScrollValRef = useRef(0);
  const activeStepRef = useRef(0);
  const dragRef = useRef<{ active: boolean; startX: number; startFrame: number }>({
    active: false,
    startX: 0,
    startFrame: 0,
  });
  const canvasDimsRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });

  const [activeHighlight, setActiveHighlight] = useState(0);

  const getFrameSrc = useCallback(
    (idx: number) =>
      `${room.frameDir}/frame-${String(idx + 1).padStart(3, "0")}.jpg`,
    [room.frameDir]
  );

  const drawFrame = useCallback(
    (targetIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      let img = imagesRef.current[targetIdx];
      if (!img || !img.complete) {
        let bestDist = Infinity;
        for (let i = 0; i < room.frameCount; i++) {
          const cand = imagesRef.current[i];
          if (cand && cand.complete) {
            const d = Math.abs(i - targetIdx);
            if (d < bestDist) {
              bestDist = d;
              img = cand;
            }
          }
        }
      }
      if (!img || !img.complete) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));

      const prev = canvasDimsRef.current;
      if (
        Math.abs(prev.w - w) > 1 ||
        Math.abs(prev.h - h) > 1 ||
        prev.dpr !== dpr ||
        canvas.width === 0
      ) {
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
        canvasDimsRef.current = { w, h, dpr };
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#090a0d";
      ctx.fillRect(0, 0, w, h);

      const imgRatio = (img.naturalWidth || 478) / (img.naturalHeight || 850);
      const viewRatio = w / h;

      let rw = w;
      let rh = h;
      if (viewRatio > imgRatio) {
        rw = w;
        rh = w / imgRatio;
      } else {
        rh = h;
        rw = h * imgRatio;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, (w - rw) / 2, (h - rh) / 2, rw, rh);
      ctx.restore();

      currentFrameRef.current = targetIdx;

      const p = room.frameCount > 1 ? targetIdx / (room.frameCount - 1) : 0;
      const pct = Math.round(p * 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.max(6, pct)}%`;
      }
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${pct}%`;
      }

      const nextStep = Math.min(
        room.highlights.length - 1,
        Math.floor(p * room.highlights.length)
      );
      if (nextStep !== activeStepRef.current) {
        activeStepRef.current = nextStep;
        setActiveHighlight(nextStep);
      }
    },
    [room.frameCount, room.highlights.length]
  );

  useEffect(() => {
    let mounted = true;
    let started = false;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

    const startLoading = () => {
      if (started || !mounted) return;
      started = true;

      const f0 = new Image();
      f0.src = getFrameSrc(0);
      f0.onload = () => {
        if (!mounted) return;
        imagesRef.current[0] = f0;
        requestAnimationFrame(() => drawFrame(0));

        let cursor = 1;
        const loadBatch = () => {
          if (!mounted || cursor >= room.frameCount) return;
          const end = Math.min(room.frameCount, cursor + 8);
          for (let i = cursor; i < end; i++) {
            const idx = i;
            const img = new Image();
            img.src = getFrameSrc(idx);
            img.onload = () => {
              if (!mounted) return;
              if (typeof img.decode === "function") {
                img.decode().catch(() => {}).finally(() => {
                  if (mounted) imagesRef.current[idx] = img;
                });
              } else {
                imagesRef.current[idx] = img;
              }
            };
          }
          cursor = end;
          if (cursor < room.frameCount) {
            timeoutHandle = setTimeout(loadBatch, 25);
          }
        };
        timeoutHandle = setTimeout(loadBatch, 25);
      };
    };

    const canvasEl = canvasRef.current;
    if (canvasEl && typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startLoading();
            observer.disconnect();
          }
        },
        { rootMargin: "300px" }
      );
      observer.observe(canvasEl);
      return () => {
        mounted = false;
        observer.disconnect();
        if (timeoutHandle) clearTimeout(timeoutHandle);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    startLoading();
    return () => {
      mounted = false;
      if (timeoutHandle) clearTimeout(timeoutHandle);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame, getFrameSrc, room.frameCount]);

  useEffect(() => {
    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [drawFrame]);

  useMotionValueEvent(scrollProgress, "change", (latest) => {
    if (Math.abs(latest - lastScrollValRef.current) > 0.003) {
      manualModeRef.current = false;
      lastScrollValRef.current = latest;
    }
    if (manualModeRef.current) return;

    const frameIdx = Math.min(
      room.frameCount - 1,
      Math.max(0, Math.round(latest * (room.frameCount - 1)))
    );
    if (frameIdx !== currentFrameRef.current) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(frameIdx));
    }
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startFrame: currentFrameRef.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 3) {
      manualModeRef.current = true;
    }
    const span = 200;
    const deltaFrames = Math.round((-dx / span) * (room.frameCount - 1));
    const nextFrame = Math.min(
      room.frameCount - 1,
      Math.max(0, dragRef.current.startFrame + deltaFrames)
    );
    if (nextFrame !== currentFrameRef.current) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(nextFrame));
    }
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const jumpToProgress = (targetP: number) => {
    manualModeRef.current = true;
    const start = currentFrameRef.current;
    const target = Math.min(
      room.frameCount - 1,
      Math.max(0, Math.round(targetP * (room.frameCount - 1)))
    );
    const t0 = performance.now();
    const dur = 400;
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const next = Math.round(start + (target - start) * eased);
      drawFrame(next);
      if (elapsed < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <div
      id={room.id}
      className="rounded-2xl border border-white/[0.1] bg-[#111318] p-3.5 sm:p-4 grid sm:grid-cols-12 gap-4 items-center"
    >
      {/* Left: Swipe + Scroll Room Pan Canvas */}
      <div className="sm:col-span-5 flex justify-center">
        <div
          className="relative w-[clamp(172px,23vh,224px)] aspect-[9/16] shrink-0 overflow-hidden rounded-xl border border-white/[0.12] bg-black cursor-grab active:cursor-grabbing touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <canvas
            ref={canvasRef}
            aria-label={`${room.title} interactive room view`}
            className="h-full w-full block"
          />

          <div className="pointer-events-none absolute top-2 left-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-mono text-white/90 backdrop-blur-sm">
              <MoveHorizontal className="h-3 w-3 text-emerald-400" />
              <span>Swipe room</span>
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-2 left-2 right-2 rounded-lg bg-black/75 border border-white/15 px-2.5 py-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between text-[10px] font-mono text-white/65 mb-1">
              <span>Pan</span>
              <span ref={percentTextRef} className="text-emerald-400 tabular-nums">
                0%
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-emerald-400"
                style={{ width: "6%" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Auto-Moving Framer Motion Highlights */}
      <div className="sm:col-span-7 space-y-2.5">
        <div>
          <span className="text-[11px] font-mono text-emerald-400">
            {room.kicker}
          </span>
          <h3 className="mt-0.5 text-lg sm:text-xl font-semibold text-white/95">
            {room.title}
          </h3>
          <p className="mt-0.5 text-xs text-white/60 leading-snug">
            {room.subtitle}
          </p>
        </div>

        <div className="space-y-1.5">
          {room.highlights.map((item, idx) => {
            const isActive = activeHighlight === idx;
            return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToProgress(item.targetProgress)}
                  className={`relative w-full text-left rounded-lg border p-2.5 transition-colors duration-200 overflow-hidden ${
                    isActive
                      ? "border-emerald-500/45 bg-emerald-500/[0.08]"
                      : "border-white/[0.08] bg-[#0b0c10] hover:border-white/20"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-r transition-colors duration-200 ${
                      isActive ? "bg-emerald-400" : "bg-transparent"
                    }`}
                  />
                  <div className="relative pl-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono ${
                          isActive ? "text-emerald-400" : "text-white/40"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-white/95">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-white/60 pl-5">
                      {item.detail}
                    </p>
                  </div>
                </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function DualRoomPanExperience() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    mass: 0.35,
    restDelta: 0.0005,
  });

  return (
    <section
      id="zones"
      ref={containerRef}
      className="scroll-mt-16 relative lg:h-[165vh] border-t border-white/[0.08]"
    >
      <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex items-center py-12 lg:py-4">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-medium text-white/50">
                Dedicated Zones
              </span>
              <h2 className="mt-0.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
                Discussion room &amp; dining space
              </h2>
            </div>
            <p className="text-xs text-white/50">
              Scroll or swipe horizontally inside either room
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {ROOMS.map((room) => (
              <RoomPanCard
                key={room.id}
                room={room}
                scrollProgress={smoothScroll}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
