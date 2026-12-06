import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Student Reviews & 4.8★ Rating | Resilience Reading Room Kuravankonam",
  description:
    "Resilience Reading Room holds a 4.8 out of 5.0 public rating across 21 reviews in Kuravankonam, Kowdiar, Thiruvananthapuram. Read verified highlights and ratings overview.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/reviews`,
  },
  openGraph: {
    title: "Student Reviews & 4.8★ Rating | Resilience Reading Room Kuravankonam",
    description:
      "4.8 out of 5.0 average rating across 21 public ratings in Kuravankonam, Kowdiar, Thiruvananthapuram.",
    url: `${siteConfig.urls.siteUrl}/reviews`,
  },
};

export default async function ReviewsPage() {
  const live = await fetchBookMyCabinLivePlans();
  const { telemetry } = siteConfig.location;
  const { google, bookMyCabin } = siteConfig.urls;

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Student Reviews", path: "/reviews" },
      ]}
      eyebrow={`Public Reputation · ${telemetry.rating}/5 Rating`}
      title={`Rated ${telemetry.rating} out of 5 across ${telemetry.reviewCount} public reviews`}
      directAnswer={`Resilience Reading Room in Kuravankonam, Kowdiar maintains a ${telemetry.rating}/5.0 average rating across ${telemetry.reviewCount} public member ratings. Students highlight distraction-free silence across our compact ~130-cabin layout, steady 13-hour air conditioning (8:30 AM – 9:30 PM), exhaust-ventilated washrooms, and personal desk sockets.`}
      plans={live.plans}
      includeAggregateRating={true}
    >
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/30 bg-[#111318] p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-mono text-emerald-400">
            <Star className="h-4 w-4 fill-emerald-400" />
            <span>
              {telemetry.rating} / 5.0 · {telemetry.reviewCount} Verified Public Ratings
            </span>
          </div>
          <blockquote className="text-sm sm:text-base text-white/90 leading-relaxed">
            &ldquo;{telemetry.featuredReview}&rdquo;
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
              href={google.businessProfileUrl}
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
    </GeoPageShell>
  );
}
