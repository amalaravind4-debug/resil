import React from "react";

interface LiveSeatAvailabilityBadgeProps {
  className?: string;
  eager?: boolean;
}

export default function LiveSeatAvailabilityBadge({
  className = "",
  eager = false,
}: LiveSeatAvailabilityBadgeProps) {
  return (
    <a
      href="https://bookmycabin.in/rooms/resilience-reading-room-kuravankonam"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center transition-opacity hover:opacity-90 ${className}`.trim()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://bookmycabin.in/embed/rooms/resilience-reading-room-kuravankonam/availability.svg"
        alt="Resilience Reading Room live seat availability on BookMyCabin"
        className="block h-auto max-w-full"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </a>
  );
}
