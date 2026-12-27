import React from "react";
import CabinTemplateClient from "@/components/showcase/CabinTemplateClient";
import { siteConfig } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";
import { buildPageGraph } from "@/lib/schema";

export const revalidate = 1800;

export default async function Page() {
  const [livePlans, liveReviews] = await Promise.all([
    fetchBookMyCabinLivePlans(),
    fetchGoogleReviewsLive(),
  ]);
  const reviewStats = {
    rating: liveReviews.rating,
    reviewCount: liveReviews.reviewCount,
  };
  const pageGraphJsonLd = buildPageGraph({
    plans: livePlans.plans,
    includeAggregateRating: true,
    reviewStats,
    reviews: liveReviews.reviews.slice(0, 3),
    seatSummary: livePlans.seatSummary,
    pagePath: "/",
    pageTitle: "Resilience Reading Room | 24/7 AC Study Hall in Trivandrum",
    breadcrumbs: [{ name: "Home", path: "/" }],
    faqs: siteConfig.faqs,
  });

  // Omit the 138-cell seatLayout from initial SSR HTML/RSC payload (~16 KB);
  // CabinHeroSequence prefetches /api/plans lazily after initial paint.
  const { seatLayout: _omitSeatLayout, ...leanPlans } = livePlans;
  void _omitSeatLayout;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraphJsonLd) }}
      />
      <CabinTemplateClient livePlans={leanPlans} liveReviews={liveReviews} />
    </>
  );
}
