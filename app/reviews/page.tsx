import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, RefreshCw, Star } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";

export const revalidate = 1800;

export async function generateMetadata(): Promise<Metadata> {
  const liveReviews = await fetchGoogleReviewsLive();

  return {
    title: `Student Reviews & ${liveReviews.rating}★ Rating | Resilience Reading Room Kuravankonam`,
    description: `Resilience Reading Room holds a ${liveReviews.rating} out of 5.0 Google rating across ${liveReviews.reviewCount} reviews in Kuravankonam, Kowdiar, Thiruvananthapuram. Read verified highlights and ratings overview.`,
    alternates: {
      canonical: `${siteConfig.urls.siteUrl}/reviews`,
    },
    openGraph: {
      title: `Student Reviews & ${liveReviews.rating}★ Rating | Resilience Reading Room Kuravankonam`,
      description: `${liveReviews.rating} out of 5.0 average rating across ${liveReviews.reviewCount} Google reviews in Kuravankonam, Kowdiar, Thiruvananthapuram.`,
      url: `${siteConfig.urls.siteUrl}/reviews`,
    },
  };
}

export default async function ReviewsPage() {
  const [live, liveReviews] = await Promise.all([
    fetchBookMyCabinLivePlans(),
    fetchGoogleReviewsLive(),
  ]);
  const { bookMyCabin } = siteConfig.urls;
  const reviewStats = {
    rating: liveReviews.rating,
    reviewCount: liveReviews.reviewCount,
  };

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Student Reviews", path: "/reviews" },
      ]}
      eyebrow={`Public Reputation · ${liveReviews.rating}/5 Google Rating`}
      title={`Rated ${liveReviews.rating} out of 5 across ${liveReviews.reviewCount} Google reviews`}
      directAnswer={`Resilience Reading Room in Kuravankonam, Kowdiar maintains a ${liveReviews.rating}/5.0 average Google rating across ${liveReviews.reviewCount} public member reviews. Students highlight distraction-free silence across our compact 130-cabin layout, steady 13-hour air conditioning (8:30 AM – 9:30 PM), exhaust-ventilated washrooms, and personal desk sockets.`}
      plans={live.plans}
      includeAggregateRating={true}
      reviewStats={reviewStats}
    >
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/30 bg-[#111318] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-mono text-emerald-400">
              <Star className="h-4 w-4 fill-emerald-400" />
              <span>
                {liveReviews.rating} / 5.0 · {liveReviews.reviewCount} Google Reviews
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
              <RefreshCw className="h-3 w-3" />
              <span>
                {liveReviews.source === "google_places"
                  ? "Auto-synced · Google"
                  : "Verified · Google"}
              </span>
            </span>
          </div>
          <blockquote className="text-sm sm:text-base text-white/90 leading-relaxed">
            &ldquo;{liveReviews.featuredReview}&rdquo;
          </blockquote>
          <p className="text-xs text-white/50">
            Featured member highlight — Market Road, Kuravankonam branch
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111318] p-6 space-y-3">
          <h2 className="text-base font-semibold text-white/95">
            What members highlight most
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-white/75">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Distraction-free silence within the 50–150 seat design</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Reliable 13-hour daily AC and personal desk sockets</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Exhaust-ventilated washrooms and on-site ₹0.85/pg printing</span>
            </li>
          </ul>
          <div className="pt-2 flex flex-wrap gap-2.5 text-xs">
            <a
              href={liveReviews.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] px-3 py-1.5 text-white/85 hover:text-white transition-colors"
            >
              <span>Maps &amp; Reviews</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={bookMyCabin.branchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] px-3 py-1.5 text-white/85 hover:text-white transition-colors"
            >
              <span>BookMyCabin Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {liveReviews.reviews.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-white/95">
              Recent Google Reviews
            </h2>
            <a
              href={liveReviews.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>See all {liveReviews.reviewCount} on Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {liveReviews.reviews.map((review) => (
              <article
                key={`${review.authorName}-${review.relativeTime}`}
                className="rounded-xl border border-white/[0.08] bg-[#111318] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1 text-emerald-400">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-emerald-400"
                      />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-white/90">
                    {review.authorName}
                  </span>
                  <span className="text-white/45">{review.relativeTime}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </GeoPageShell>
  );
}
