"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { domAnimation, LazyMotion } from "framer-motion";
import type {
  BookMyCabinLivePayload,
  BookMyCabinSeatLayout,
} from "@/lib/bookmycabin";
import type { GoogleReviewsLivePayload } from "@/lib/google-reviews";
import ShowcaseHeader from "@/components/showcase/ShowcaseHeader";
import CabinHeroSequence from "@/components/showcase/CabinHeroSequence";
import ZonesAndPlansBand from "@/components/showcase/ZonesAndPlansBand";
import AmenitiesAndComparisonBand from "@/components/showcase/AmenitiesAndComparisonBand";
import LocationGuidesFaqBand from "@/components/showcase/LocationGuidesFaqBand";
import { SHOWCASE_MEDIA } from "@/components/showcase/tokens";

const EveningTransitionBand = dynamic(
  () => import("@/components/showcase/EveningTransitionBand")
);
const CabinMovementLab = dynamic(
  () => import("@/components/showcase/CabinMovementLab")
);
const AiEcosystemBand = dynamic(
  () => import("@/components/showcase/AiEcosystemBand")
);
const ZonesMotionBand = dynamic(
  () => import("@/components/showcase/ZonesMotionBand")
);
const QrPrintBand = dynamic(() => import("@/components/showcase/QrPrintBand"));

const BAND_IDS = {
  evening: ["evening-threshold"],
  compare: ["compare"],
  ai: ["ai"],
  walkthroughs: ["walkthroughs"],
  printing: ["printing"],
} as const;

function DeferredBand({
  ids,
  minHeight,
  bgClass = "bg-[#161513]",
  children,
}: {
  ids: readonly string[];
  minHeight: number;
  bgClass?: string;
  children: React.ReactNode;
}) {
  const placeholderRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const hash = window.location.hash.slice(1);
    if (hash && ids.includes(hash)) {
      setMounted(true);
      return;
    }

    const onHashChange = () => {
      const nextHash = window.location.hash.slice(1);
      if (nextHash && ids.includes(nextHash)) {
        setMounted(true);
      }
    };
    window.addEventListener("hashchange", onHashChange);

    const el = placeholderRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return () => window.removeEventListener("hashchange", onHashChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px" }
    );
    observer.observe(el);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      observer.disconnect();
    };
  }, [ids, mounted]);

  if (mounted) {
    return <>{children}</>;
  }

  return (
    <div
      ref={placeholderRef}
      id={ids.length === 1 ? ids[0] : undefined}
      className={`scroll-mt-16 w-full ${bgClass}`}
      style={{ minHeight }}
    >
      {ids.length > 1 &&
        ids.map((id) => (
          <div
            key={id}
            id={id}
            className="scroll-mt-16"
            style={{ minHeight: Math.floor(minHeight / ids.length) }}
          />
        ))}
    </div>
  );
}

export interface CabinTemplateClientProps {
  livePlans: BookMyCabinLivePayload;
  liveReviews: GoogleReviewsLivePayload;
  videoSources?: {
    explodeTransition?: string | null;
    detailPush?: string | null;
    eveningGlide?: string | null;
  };
}

/**
 * Full, reusable Framer Motion Web UI Template for Resilience Reading Room.
 * Uses strict LazyMotion (domAnimation) and defers below-the-fold dynamic bands
 * via IntersectionObserver so hero WebGL loads without preload or hydration contention.
 */
export default function CabinTemplateClient({
  livePlans,
  liveReviews,
  videoSources,
}: CabinTemplateClientProps) {
  const reviewStats = {
    rating: liveReviews.rating,
    reviewCount: liveReviews.reviewCount,
  };
  const [sharedSeatLayout, setSharedSeatLayout] = useState<
    BookMyCabinSeatLayout | undefined
  >(undefined);

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="min-h-screen bg-[#eae8e3] text-[#1f1b16]">
        <ShowcaseHeader />
        <main>
          <CabinHeroSequence
            reviewStats={reviewStats}
            seatSummary={livePlans.seatSummary}
            onSeatLayoutLoaded={setSharedSeatLayout}
          />
          {/* Heavy interactive media bands stay deferred until approached */}
          <DeferredBand ids={BAND_IDS.evening} minHeight={640} bgClass="bg-[#161513]">
            <EveningTransitionBand
              videoSrc={videoSources?.eveningGlide ?? SHOWCASE_MEDIA.videos.eveningGlide}
            />
          </DeferredBand>
          <DeferredBand ids={BAND_IDS.compare} minHeight={760} bgClass="bg-[#161513]">
            <CabinMovementLab />
          </DeferredBand>
          <DeferredBand ids={BAND_IDS.ai} minHeight={720} bgClass="bg-[#161513]">
            <AiEcosystemBand />
          </DeferredBand>
          <DeferredBand ids={BAND_IDS.walkthroughs} minHeight={1080} bgClass="bg-[#161513]">
            <ZonesMotionBand />
          </DeferredBand>
          <DeferredBand ids={BAND_IDS.printing} minHeight={960} bgClass="bg-[#12110f]">
            <QrPrintBand />
          </DeferredBand>
          {/* Core SEO/schema bands stay SSR-rendered (content-visibility: auto skips offscreen paint) */}
          <div className="[content-visibility:auto] [contain-intrinsic-size:auto_1800px]">
            <ZonesAndPlansBand
              livePlans={livePlans}
              reviewStats={reviewStats}
              seatLayout={sharedSeatLayout}
            />
          </div>
          <div className="[content-visibility:auto] [contain-intrinsic-size:auto_1200px]">
            <AmenitiesAndComparisonBand
              liveReviews={liveReviews}
              seatSummary={livePlans.seatSummary}
            />
          </div>
          <LocationGuidesFaqBand reviewStats={reviewStats} />
        </main>
      </div>
    </LazyMotion>
  );
}
