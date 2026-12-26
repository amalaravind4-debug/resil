"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface LiveSeatAvailabilityBadgeProps {
  className?: string;
  eager?: boolean;
}

export default function LiveSeatAvailabilityBadge({
  className = "",
  eager = false,
}: LiveSeatAvailabilityBadgeProps) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href="https://bookmycabin.in/rooms/resilience-reading-room-kuravankonam"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[28px] items-center transition-opacity hover:opacity-90 ${className}`.trim()}
    >
      {failed ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Check Live 130-Seat Availability</span>
          <ArrowUpRight className="h-3 w-3" />
        </span>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="https://bookmycabin.in/embed/rooms/resilience-reading-room-kuravankonam/availability.svg"
          alt="Resilience Reading Room live seat availability on BookMyCabin"
          className="block h-auto max-w-full min-h-[24px]"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </a>
  );
}
