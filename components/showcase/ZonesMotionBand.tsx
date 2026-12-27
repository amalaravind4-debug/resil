"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { EASE_ARCHITECTURAL } from "@/components/showcase/tokens";

interface RoomHighlight {
  id: string;
  title: string;
  detail: string;
  targetProgress: number;
}

interface RoomConfig {
  id: string;
  code: string;
  kicker: string;
  title: string;
  subtitle: string;
  frameDir: string;
  frameCount: number;
  highlights: RoomHighlight[];
}

const ROOMS: RoomConfig[] = [
  {
    id: "discussion",
    code: "Zone 01",
    kicker: "Partitioned room",
    title: "Discussion room",
    subtitle: "Step inside for group study, mock interviews, or calls — with its own router and table-side plugs.",
    frameDir: "/showcase/frames/discussion",
    frameCount: 24,
    highlights: [
      {
        id: "router",
        title: "Dedicated Wi-Fi router",
        detail: "Wall-mounted fiber router dedicated to the enclosed room.",
        targetProgress: 0.08,
      },
      {
        id: "plugs",
        title: "Table-side plug points",
        detail: "Power sockets right along the study tables for laptops.",
        targetProgress: 0.45,
      },
      {
        id: "tables",
        title: "4-seat tables & wall fans",
        detail: "Bright, well-ventilated tables separated from the quiet hall.",
        targetProgress: 0.9,
      },
    ],
  },
  {
    id: "dining",
    code: "Zone 02",
    kicker: "Closed-door room",
    title: "Dining space",
    subtitle: "Eat lunch or take a tea break behind closed doors near the RO water station.",
    frameDir: "/showcase/frames/dining",
    frameCount: 24,
    highlights: [
      {
        id: "door",
        title: "Closed-door separation",
        detail: "Keeps food aromas and break-time chatter out of the reading hall.",
        targetProgress: 0.1,
      },
      {
        id: "seating",
        title: "Counter bench & stools",
        detail: "Clean perimeter counter with movable stools for quick meals.",
        targetProgress: 0.5,
      },
      {
        id: "ventilation",
        title: "Bright & airy break room",
        detail: "Easy-to-clean tiled room with wall fan and CCTV.",
        targetProgress: 0.9,
      },
    ],
  },
];

function RoomCanvasCard({
  room,
  scrollProgress,
  index,
}: {
  room: RoomConfig;
  scrollProgress: MotionValue<number>;
  index: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(room.frameCount).fill(null)
  );
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const manualRef = useRef(false);
  const lastScrollRef = useRef(0);
  const activeStepRef = useRef(0);
  const dragRef = useRef<{ active: boolean; startX: number; startFrame: number }>({
    active: false,
    startX: 0,
    startFrame: 0,
  });
  const dimsRef = useRef<{ w: number; h: number; dpr: number }>({
    w: 0,
    h: 0,
    dpr: 1,
  });

  const [activeHighlight, setActiveHighlight] = useState(0);
  const frameY = useTransform(
    scrollProgress,
    [0, 1],
    index === 0 ? [10, -10] : [-10, 10]
  );

  const getFrameSrc = useCallback(
    (idx: number) => `${room.frameDir}/frame-${String(idx + 1).padStart(3, "0")}.webp`,
    [room.frameDir]
  );

  const drawFrame = useCallback(
    (targetIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      let img = imagesRef.current[targetIdx];
      if (!img || !img.complete) {
        let best = Infinity;
        for (let i = 0; i < room.frameCount; i++) {
          const cand = imagesRef.current[i];
          if (cand && cand.complete) {
            const d = Math.abs(i - targetIdx);
            if (d < best) {
              best = d;
              img = cand;
            }
          }
        }
      }
      if (!img || !img.complete) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));

      const prev = dimsRef.current;
      if (
        Math.abs(prev.w - w) > 1 ||
        Math.abs(prev.h - h) > 1 ||
        prev.dpr !== dpr ||
        canvas.width === 0
      ) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        dimsRef.current = { w, h, dpr };
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#12110f";
      ctx.fillRect(0, 0, w, h);

      const imgRatio = (img.naturalWidth || 280) / (img.naturalHeight || 498);
      const viewRatio = w / h;
      const rw = viewRatio > imgRatio ? w : h * imgRatio;
      const rh = viewRatio > imgRatio ? w / imgRatio : h;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      ctx.drawImage(img, (w - rw) / 2, (h - rh) / 2, rw, rh);
      ctx.restore();

      currentFrameRef.current = targetIdx;

      const p = room.frameCount > 1 ? targetIdx / (room.frameCount - 1) : 0;
      const pct = Math.round(p * 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, p)})`;
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${pct}%`;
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

      const f0 = new window.Image();
      f0.src = getFrameSrc(0);
      f0.onload = () => {
        if (!mounted) return;
        imagesRef.current[0] = f0;
        requestAnimationFrame(() => drawFrame(0));

        let cursor = 1;
        const loadBatch = () => {
          if (!mounted || cursor >= room.frameCount) return;
          const end = Math.min(room.frameCount, cursor + 4);
          for (let i = cursor; i < end; i++) {
            const idx = i;
            const img = new window.Image();
            img.src = getFrameSrc(idx);
            img.onload = () => {
              if (!mounted) return;
              if (typeof img.decode === "function") {
                img
                  .decode()
                  .catch(() => {})
                  .finally(() => {
                    if (mounted) imagesRef.current[idx] = img;
                  });
              } else {
                imagesRef.current[idx] = img;
              }
            };
          }
          cursor = end;
          if (cursor < room.frameCount) {
            timeoutHandle = setTimeout(loadBatch, 20);
          }
        };
        timeoutHandle = setTimeout(loadBatch, 20);
      };
    };

    const el = canvasRef.current;
    if (el && typeof IntersectionObserver !== "undefined") {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startLoading();
            obs.disconnect();
          }
        },
        { rootMargin: "200px" }
      );
      obs.observe(el);
      return () => {
        mounted = false;
        obs.disconnect();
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
    if (Math.abs(latest - lastScrollRef.current) > 0.003) {
      manualRef.current = false;
      lastScrollRef.current = latest;
    }
    if (manualRef.current) return;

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
    if (Math.abs(dx) > 3) manualRef.current = true;
    const span = 220;
    const delta = Math.round((-dx / span) * (room.frameCount - 1));
    const next = Math.min(
      room.frameCount - 1,
      Math.max(0, dragRef.current.startFrame + delta)
    );
    if (next !== currentFrameRef.current) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(next));
    }
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const jumpTo = (targetP: number) => {
    manualRef.current = true;
    const start = currentFrameRef.current;
    const target = Math.min(
      room.frameCount - 1,
      Math.max(0, Math.round(targetP * (room.frameCount - 1)))
    );
    const t0 = performance.now();
    const dur = 420;
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      drawFrame(Math.round(start + (target - start) * eased));
      if (elapsed < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <m.article
      id={room.id}
      initial={{ opacity: 0, x: index === 0 ? -32 : 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.56, delay: index * 0.08, ease: EASE_ARCHITECTURAL }}
      className="rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-4 grid sm:grid-cols-12 gap-4 items-center will-change-[transform,opacity]"
    >
      <div className="sm:col-span-5 flex flex-col items-center gap-2">
        <m.div
          style={{ y: frameY }}
          whileHover={{ scale: 1.015 }}
          transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
          className="relative w-[clamp(160px,22vh,224px)] aspect-[9/16] shrink-0 overflow-hidden rounded-xl border border-[#efe9de]/[0.1] bg-[#12110f] cursor-grab active:cursor-grabbing touch-pan-y select-none will-change-transform"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <canvas
            ref={canvasRef}
            aria-label={`${room.title} interactive pan walkthrough`}
            className="h-full w-full block"
          />
        </m.div>

        <div className="w-[clamp(160px,22vh,224px)] space-y-1">
          <div className="flex items-center justify-between text-[12px] font-mono text-[#8f877b] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#72be59]" strokeWidth={1.5} />
              <span>{room.code}</span>
            </span>
            <span ref={percentRef} className="text-[#b4ac9f]">
              0%
            </span>
          </div>
          <div className="h-[2px] w-full bg-[#efe9de]/[0.12] overflow-hidden rounded-full">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[#72be59] origin-left"
              style={{ transform: "scaleX(0.06)" }}
            />
          </div>
        </div>
      </div>

      <div className="sm:col-span-7 space-y-4">
        <div className="space-y-1">
          <p className="text-[12px] font-mono text-[#72be59]">{room.kicker}</p>
          <h3 className="text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#efe9de]">
            {room.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
            {room.subtitle}
          </p>
        </div>

        <div className="divide-y divide-[#efe9de]/[0.08] border-t border-b border-[#efe9de]/[0.08]">
          {room.highlights.map((item, idx) => {
            const isActive = activeHighlight === idx;
            return (
              <m.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, x: index === 0 ? -12 : 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileTap={{ scale: 0.99 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(idx * 0.06, 0.18),
                  ease: EASE_ARCHITECTURAL,
                }}
                onClick={() => jumpTo(item.targetProgress)}
                className={`relative w-full text-left py-3 px-3 transition-colors duration-150 ${
                  isActive ? "bg-[#25221e]" : "hover:bg-[#221f1b]"
                }`}
              >
                <m.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    scaleY: isActive ? 1 : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                  style={{ transformOrigin: "top center" }}
                  className="absolute left-0 top-2 bottom-2 w-0.5 bg-[#72be59]"
                />
                <m.div
                  initial={false}
                  animate={{ x: isActive ? 4 : 0 }}
                  transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`text-[11px] font-mono tabular-nums transition-colors ${
                        isActive ? "text-[#72be59]" : "text-[#8f877b]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#efe9de]">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-0.5 pl-6 text-xs text-[#b4ac9f]">
                    {item.detail}
                  </p>
                </m.div>
              </m.button>
            );
          })}
        </div>
      </div>
    </m.article>
  );
}

export default function ZonesMotionBand() {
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
      id="walkthroughs"
      ref={containerRef}
      className="scroll-mt-16 relative overflow-x-clip lg:h-[175vh] bg-[#161513] text-[#efe9de] border-t border-[#efe9de]/[0.08]"
    >
      <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex items-center py-16 lg:py-6">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-6">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          >
            <div className="space-y-1.5">
              <p className="text-[12px] font-mono text-[#72be59]">
                Take a break without disturbing the hall
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Discussion room &amp; dining space
              </h2>
            </div>
            <p className="text-xs font-mono text-[#8f877b]">
              Scroll or drag left &amp; right inside either room
            </p>
          </m.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ROOMS.map((room, idx) => (
              <RoomCanvasCard
                key={room.id}
                room={room}
                scrollProgress={smoothScroll}
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
