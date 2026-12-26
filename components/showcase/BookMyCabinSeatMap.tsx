"use client";

import React, { useEffect, useMemo, useState } from "react";
import type {
  BookMyCabinLivePayload,
  BookMyCabinSeatCell,
  BookMyCabinSeatLayout,
} from "@/lib/bookmycabin";
import { siteConfig } from "@/lib/site-config";

interface BookMyCabinSeatMapProps {
  initialLayout?: BookMyCabinSeatLayout;
}

/**
 * Renders the exact live Resilience Reading Room floor plan from BookMyCabin
 * (11 x 23 grid: 130 numbered cabins, central walkway aisle, 4 AC units,
 * 2 entry points, and 2 washrooms) — fetches lazily from /api/plans when not
 * pre-populated so initial RSC HTML stays tiny.
 */
export default function BookMyCabinSeatMap({
  initialLayout,
}: BookMyCabinSeatMapProps) {
  const [layout, setLayout] = useState<BookMyCabinSeatLayout | undefined>(
    initialLayout
  );
  const [loading, setLoading] = useState<boolean>(!initialLayout?.items?.length);
  const [selected, setSelected] = useState<BookMyCabinSeatCell | null>(null);

  useEffect(() => {
    if (initialLayout?.items?.length) {
      setLayout(initialLayout);
      setLoading(false);
    }
  }, [initialLayout]);

  useEffect(() => {
    if (layout || initialLayout?.items?.length) return;
    let active = true;
    fetch("/api/plans", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: BookMyCabinLivePayload | null) => {
        if (!active) return;
        if (payload?.seatLayout?.items?.length) {
          setLayout((prev) => prev ?? payload.seatLayout);
        }
      })
      .catch(() => {
        // Fallback links directly to BookMyCabin
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [layout, initialLayout]);

  const cellMap = useMemo(() => {
    const map = new Map<string, BookMyCabinSeatCell>();
    if (!layout) return map;
    for (const item of layout.items) {
      map.set(`${item.row}-${item.col}`, item);
    }
    return map;
  }, [layout]);

  if (loading) {
    return (
      <div className="rounded-xl border border-[#1f1b16]/[0.1] bg-[#f7f4ee]/90 p-4 text-xs font-mono text-[#564e44]">
        Loading live 130-cabin BookMyCabin layout...
      </div>
    );
  }

  if (!layout || layout.items.length === 0) {
    return (
      <div className="rounded-xl border border-[#1f1b16]/[0.1] bg-[#f7f4ee]/90 p-4 text-xs font-mono text-[#564e44]">
        <span>Live 130-cabin floor map hosted on </span>
        <a
          href={siteConfig.urls.bookMyCabin.branchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2f6619] underline underline-offset-2"
        >
          BookMyCabin
        </a>
      </div>
    );
  }

  const totalCells = layout.rows * layout.cols;

  return (
    <div className="rounded-xl border border-[#1f1b16]/[0.1] bg-[#f7f4ee]/95 p-3 sm:p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#564e44] tabular-nums">
        <span>
          {layout.bookableCount} cabins · {layout.vacantCount} open
          {layout.queueWaiting > 0 ? ` · ${layout.queueWaiting} waiting` : ""}
        </span>
        <span className="text-[#6b6257]">Live · BookMyCabin</span>
      </div>

      <div className="overflow-x-auto pb-0.5">
        <div
          role="img"
          aria-label={`Resilience Reading Room live BookMyCabin seat layout with ${layout.bookableCount} cabins and ${layout.vacantCount} open`}
          className="grid gap-[2px] min-w-[340px]"
          style={{
            gridTemplateColumns: `repeat(${layout.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${layout.rows}, minmax(10px, 13px))`,
          }}
        >
          {Array.from({ length: totalCells }, (_, idx) => {
            const r = Math.floor(idx / layout.cols);
            const c = idx % layout.cols;
            const cell = cellMap.get(`${r}-${c}`);

            if (!cell) {
              return <span key={idx} aria-hidden="true" className="block" />;
            }

            if (cell.type === "ac") {
              return (
                <span
                  key={cell.id}
                  title="Split AC"
                  className="flex items-center justify-center rounded-[2px] border border-[#2f6619]/35 bg-[#2f6619]/[0.08] text-[7px] font-mono leading-none text-[#2f6619]"
                >
                  AC
                </span>
              );
            }

            if (cell.type === "entry") {
              return (
                <span
                  key={cell.id}
                  title="Entrance"
                  className="flex items-center justify-center rounded-[2px] bg-[#1f1b16]/[0.14] text-[7px] font-mono leading-none text-[#1f1b16]/75"
                >
                  IN
                </span>
              );
            }

            if (cell.type === "bathroom") {
              return (
                <span
                  key={cell.id}
                  title="Washroom"
                  className="flex items-center justify-center rounded-[2px] border border-[#1f1b16]/[0.16] bg-[#e5e1d8] text-[7px] font-mono leading-none text-[#564e44]"
                >
                  WC
                </span>
              );
            }

            const statusColor = cell.held
              ? "bg-[#b88424] text-white"
              : cell.vacant
                ? "bg-[#2f6619] text-white"
                : "bg-[#1f1b16]/[0.2] text-[#1f1b16]/75 hover:bg-[#1f1b16]/[0.35]";

            const isSelected = selected?.id === cell.id;

            return (
              <button
                key={cell.id}
                type="button"
                onClick={() => setSelected(isSelected ? null : cell)}
                title={`Cabin ${cell.label} · ${cell.held ? "Held" : cell.vacant ? "Open" : "Occupied"}`}
                aria-label={`Cabin ${cell.label}, ${cell.held ? "Held" : cell.vacant ? "Open" : "Occupied"}`}
                className={`rounded-[2px] text-[8px] font-mono leading-none tabular-nums transition-colors ${statusColor} ${
                  isSelected ? "ring-1 ring-[#1f1b16] ring-offset-1 ring-offset-[#f7f4ee]" : ""
                }`}
              >
                {cell.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#1f1b16]/[0.08] text-[11px] font-mono text-[#564e44] tabular-nums">
        {selected ? (
          <span>
            Cabin #{selected.label} ·{" "}
            <span className={selected.vacant ? "text-[#2f6619]" : "text-[#1f1b16]"}>
              {selected.held ? "Held" : selected.vacant ? "Open" : "Occupied"}
            </span>
          </span>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-[#2f6619]" />
              <span>Open</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-[#b88424]" />
              <span>Held</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-[#1f1b16]/[0.2]" />
              <span>Occupied</span>
            </span>
            <span className="text-[#6b6257]">AC · IN · WC</span>
          </div>
        )}
        <a
          href={siteConfig.urls.bookMyCabin.branchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2f6619] hover:underline underline-offset-2"
        >
          Book on BMC
        </a>
      </div>
    </div>
  );
}
