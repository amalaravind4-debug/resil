import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, RefreshCw, Star } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

const RETENTION_HIGHLIGHTS = [
  {
    title: "Calm 130-Cabin Floor",
    detail:
      "Capped within our 50–150 seat distraction-free standard on an above-ground floor so aisles stay quiet even during peak UPSC, KAS, and NEET-PG exam months.",
  },
  {
    title: "24/7 Access & 13h Split AC",
    detail:
      "Steady cooling from 8:30 AM to 9:30 PM paired with silent inverter backup lets night owls and early-morning aspirants keep unbroken routines year-round.",
  },
  {
    title: "On-Site QR Print & Lockers",
    detail:
      "Lockable dual-shelf wooden cabinets keep reference books at your desk while the Konica Minolta bizhub 195 self-print station handles PDFs from ₹0.85/page.",
  },
  {
    title: "Transparent Live Booking",
    detail:
      "Members pick their exact cabin number on BookMyCabin with real-time vacancy visibility, clear tariffs from ₹800/mo, and our Student Partnership Programme.",
  },
];

const REVIEW_FAQS: FAQItem[] = [
  {
    question: "Where do Resilience Reading Room reviews come from?",
    answer:
      "All ratings and member reviews shown on this page reflect public Google Maps reviews left by students and aspirants studying at our Market Road, Kuravankonam, Thiruvananthapuram branch.",
  },
  {
    question: "Can I visit the Kuravankonam study hall in person before booking?",
    answer:
      "Yes. Drop by TC 24/1816-4, Market Road, Kuravankonam (~320m from Kuravankonam Junction) or message +91 82812 08267 on WhatsApp to inspect the cabins, ergonomic chairs, discussion room, and dining space before reserving a seat.",
  },
  {
    question: "What if all 130 dedicated cabins are currently full?",
    answer:
      "You can join the live online waitlist directly on BookMyCabin (bookmycabin.in/rooms/resilience-reading-room-kuravankonam) or start with a 4-Hour Daily Pass (₹800/mo) or Monthly Temporary Pass (₹1,200/mo, no deposit, ₹250 admission fee).",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const liveReviews = await fetchGoogleReviewsLive();

  return buildPageMetadata({
    title: `Student Reviews & ${liveReviews.rating}★ Google Rating`,
    description: `Resilience Reading Room holds a ${liveReviews.rating}/5 Google rating across ${liveReviews.reviewCount} reviews in Kuravankonam, Kowdiar, Thiruvananthapuram. Read verified highlights.`,
    path: "/reviews",
    ogDescription: `${liveReviews.rating} out of 5.0 average rating across ${liveReviews.reviewCount} Google reviews in Kuravankonam, Kowdiar, Thiruvananthapuram.`,
  });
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
      faqs={REVIEW_FAQS}
      includeAggregateRating={true}
      reviewStats={reviewStats}
      reviews={liveReviews.reviews}
    >
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#72be59]/35 bg-[#1c1a18] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-mono text-[#72be59]">
              <Star className="h-4 w-4 fill-emerald-400" />
              <span>
                {liveReviews.rating} / 5.0 · {liveReviews.reviewCount} Google Reviews
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#72be59]/35 bg-emerald-500/[0.08] px-2.5 py-0.5 text-[11px] font-mono text-[#8fd178]">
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

        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-6 space-y-3">
          <h2 className="text-base font-semibold text-white/95">
            What members highlight most
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-white/75">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#72be59] shrink-0" />
              <span>Distraction-free silence within the 50–150 seat design</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#72be59] shrink-0" />
              <span>Reliable 13-hour daily AC and personal desk sockets</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#72be59] shrink-0" />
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
              className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178] transition-colors"
            >
              <span>See all {liveReviews.reviewCount} on Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {liveReviews.reviews.map((review) => (
              <article
                key={`${review.authorName}-${review.relativeTime}`}
                className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1 text-[#72be59]">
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

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-white/95">
              Why Aspirants Stay Across Full Exam Cycles
            </h2>
            <p className="text-xs sm:text-sm text-[#8f877b]">
              Recurring themes across member reviews from Kuravankonam, Kowdiar, Pattom, and Medical College students.
            </p>
          </div>
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178]"
          >
            <span>Inspect cabin specs</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {RETENTION_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-[#72be59]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white/95">
          Reviews &amp; Branch Visit FAQs
        </h2>
        <FaqAccordion items={REVIEW_FAQS} />
      </section>
    </GeoPageShell>
  );
}
