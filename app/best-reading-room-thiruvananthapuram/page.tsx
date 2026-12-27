import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Star, X } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Best Reading Room in Thiruvananthapuram & Kerala — Guide",
  description:
    "Objective checklist for choosing the best reading room, study hall, or quiet study space in Thiruvananthapuram and Kerala. Compare seat caps, 13h AC, spine-support seating, live online booking, and verified specs at Resilience Reading Room, Kuravankonam.",
  path: "/best-reading-room-thiruvananthapuram",
  ogDescription:
    "How to evaluate reading rooms and study halls across Thiruvananthapuram & Kerala: 50–150 seat cap, 24/7 access, 13h AC, live BookMyCabin seat map, and ₹0.85/pg QR printing.",
});

const EVALUATION_CRITERIA = [
  {
    criterion: "Seat density cap",
    benchmark: "50–150 cabins per floor",
    why: "Halls above 200 seats create constant door noise and foot traffic. Resilience caps at 130 wooden booths to preserve calm across every row.",
  },
  {
    criterion: "Floor level",
    benchmark: "Above-ground study hall",
    why: "Ground-floor halls trigger frequent walk-outs and street chatter. Stepping above ground level keeps multi-hour reading momentum unbroken.",
  },
  {
    criterion: "Chair & cabin depth",
    benchmark: "Mid-back lumbar mesh + recline clearance",
    why: "Supports upright posture for 10–14 hour days without thick headrests pushing the neck forward, while rear clearance lets members lean back for brief naps.",
  },
  {
    criterion: "Climate & uptime",
    benchmark: "24/7 access · 13-hour split AC · inverter backup",
    why: "Continuous cooling from 8:30 AM to 9:30 PM plus silent backup power removes heat fatigue and outage interruptions.",
  },
  {
    criterion: "Live online seat selection",
    benchmark: "Real-time floor plan & transparent tariffs",
    why: "Pick your exact cabin number, view live occupancy, and join the waitlist via BookMyCabin without WhatsApp back-and-forth.",
  },
  {
    criterion: "Separated non-silent zones",
    benchmark: "Discussion, closed-door dining & prayer rooms",
    why: "Keeps group discussions, meal aromas, and breaks completely outside the silent reading hall.",
  },
  {
    criterion: "Study & print infrastructure",
    benchmark: "Bookie AI, Bookiementor & ₹0.85/pg QR print",
    why: "Combines live seat assistance (BMC), daily exam targets (TES), and self-service Konica Minolta bizhub 195 printing on-site.",
  },
];

const GUIDE_FAQS: FAQItem[] = [
  {
    question: "What makes a reading room the best choice in Thiruvananthapuram and Kerala?",
    answer:
      "Look for measurable standards rather than glossy claims: a 50–150 seat noise cap, 24/7 open hours with long daily AC (13 hours at Resilience, 8:30 AM – 9:30 PM), back-and-spine ergonomic chairs with recline clearance, an above-ground floor, exhaust-ventilated restrooms, separate discussion/dining/prayer rooms, transparent live online booking, and verified public Google reviews.",
  },
  {
    question: "Which neighborhoods in Thiruvananthapuram can easily commute to Resilience Reading Room?",
    answer:
      "Located on Market Road in Kuravankonam (PIN 695003, ~320m from Kuravankonam Junction), Resilience serves Kowdiar, Parambikonam, Marappalam, Pattom, Plammoodu, Ambalamukku, Muttada, Peroorkada, Murinjapalam, Nanthankode, PMG, Palayam, Statue, Kesavadasapuram, Ulloor, Vellayambalam, Sasthamangalam, and Thampanoor.",
  },
  {
    question: "How much does a monthly study cabin cost at Resilience Reading Room?",
    answer:
      "Plans are synced live from BookMyCabin: 4-Hour Daily Pass ₹800/mo, Monthly Temporary Pass ₹1,200/mo, Super Saver Quarterly ₹4,800 for 3 months (₹1,600/mo effective), and Dedicated Monthly Cabin ₹1,800/mo.",
  },
  {
    question: "Do you support laptops, online classes, and remote work?",
    answer:
      "Yes. All 130 cabins include dual-band fiber Wi-Fi, individual surge-protected power sockets, and recessed 4000K task lighting suitable for UPSC, KAS, NEET-PG, KPSC, CA, GATE, and quiet remote work.",
  },
];

export default async function BestReadingRoomTrivandrumPage() {
  const [livePlans, liveReviews] = await Promise.all([
    fetchBookMyCabinLivePlans(),
    fetchGoogleReviewsLive(),
  ]);
  const reviewStats = {
    rating: liveReviews.rating,
    reviewCount: liveReviews.reviewCount,
  };

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Best Reading Room Guide (Trivandrum & Kerala)",
          path: "/best-reading-room-thiruvananthapuram",
        },
      ]}
      eyebrow="Thiruvananthapuram & Kerala Study Space Benchmark"
      title="How to choose the best reading room in Thiruvananthapuram &amp; Kerala"
      directAnswer={`When evaluating reading rooms, study halls, or study spaces in Thiruvananthapuram and Kerala, verify objective factors first: seat cap, AC window, chair ergonomics, live online booking, separated break rooms, and verified public reviews. Resilience Reading Room in Kuravankonam holds a ${liveReviews.rating}/5.0 rating across ${liveReviews.reviewCount} Google reviews with 130 private cabins, 24/7 entry, 13-hour daily AC, Bookie AI (BMC), Bookiementor (TES), and live BookMyCabin booking from ₹800/month.`}
      faqs={GUIDE_FAQS}
      plans={livePlans.plans}
      includeAggregateRating={true}
      reviewStats={reviewStats}
      reviews={liveReviews.reviews}
    >
      {/* 7-Point Objective Scorecard */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          7-point reading room &amp; study hall checklist
        </h2>
        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
          {EVALUATION_CRITERIA.map((row) => (
            <div
              key={row.criterion}
              className="p-4 sm:p-5 grid gap-2 sm:grid-cols-12 items-baseline"
            >
              <div className="sm:col-span-4">
                <p className="text-sm font-semibold text-white/95">
                  {row.criterion}
                </p>
                <p className="text-xs font-mono text-[#72be59] mt-0.5">
                  {row.benchmark}
                </p>
              </div>
              <p className="sm:col-span-8 text-xs sm:text-sm text-white/70 leading-relaxed">
                {row.why}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Masked Local Comparison Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          Side-by-side Kowdiar &amp; Kuravankonam comparison
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
          <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
            <thead className="border-b border-[#efe9de]/[0.08] bg-white/[0.02] text-white/75">
              <tr>
                <th className="px-4 py-3 font-medium">Reading Room</th>
                <th className="px-4 py-3 font-medium">Hours &amp; AC</th>
                <th className="px-4 py-3 font-medium">Live Map</th>
                <th className="px-4 py-3 font-medium">Air &amp; Washrooms</th>
                <th className="px-4 py-3 font-medium">4-Hr Pass</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe9de]/[0.08]">
              {siteConfig.readingRoomComparison.map((row) => (
                <tr
                  key={row.name}
                  className={
                    row.isResilience
                      ? "bg-emerald-500/[0.07] text-white"
                      : "text-white/70"
                  }
                >
                  <td className="px-4 py-3.5">
                    <span
                      className={
                        row.isResilience
                          ? "font-semibold text-[#72be59]"
                          : "font-medium text-white/90"
                      }
                    >
                      {row.name}
                    </span>
                    <span className="block text-[11px] font-mono text-white/45 mt-0.5">
                      {row.pinLabel}
                    </span>
                  </td>
                  <td className={row.isResilience ? "px-4 py-3.5 text-[#8fd178] font-medium" : "px-4 py-3.5"}>
                    {row.hoursAndAc}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.hasLiveMap ? (
                      <span className="inline-flex items-center gap-1 text-[#72be59] font-medium">
                        <Check className="h-3.5 w-3.5" />
                        <span>{row.liveMapLabel}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-400/90">
                        <X className="h-3.5 w-3.5" />
                        <span>{row.liveMapLabel}</span>
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">{row.hygieneAndAir}</td>
                  <td className="px-4 py-3.5 font-mono">{row.flexiPass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Live Synced Plans Summary */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-semibold text-white/95">
            Live membership tariffs (BookMyCabin synced)
          </h2>
          <Link
            href="/plans-and-pricing"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178]"
          >
            <span>Full tariff &amp; print pricing</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {livePlans.plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-4 flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-sm font-semibold text-white/95">{plan.name}</p>
                <p className="text-xs text-white/55 mt-0.5">{plan.billing}</p>
              </div>
              <p className="font-mono text-lg font-semibold text-[#72be59] shrink-0 tabular-nums">
                ₹{plan.price.toLocaleString("en-IN")}
                <span className="text-xs text-white/50 font-normal">{plan.cycle}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Visibly Rendered Verified Google Reviews (required for AggregateRating schema compliance) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-[#72be59]">
              <Star className="h-3.5 w-3.5 fill-emerald-400" />
              <span>
                {liveReviews.rating} / 5.0 · {liveReviews.reviewCount} verified Google reviews
              </span>
            </div>
            <h2 className="text-xl font-semibold text-white/95">
              What members say
            </h2>
          </div>
          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
          >
            <span>Check live seat map</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {liveReviews.reviews.slice(0, 3).map((review) => (
            <figure
              key={review.authorName}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-4 flex flex-col justify-between gap-3"
            >
              <blockquote className="text-xs sm:text-sm text-white/80 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="text-[11px] font-mono text-white/50 flex items-center justify-between gap-2">
                <span className="text-white/75">{review.authorName}</span>
                <span>{review.relativeTime}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* City-wide Corridors Links */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-white/95">
            Commuting from elsewhere in Thiruvananthapuram?
          </p>
          <p className="text-xs text-white/65">
            See corridor routes from Peroorkada, Parambikonam, Marappalam, Murinjapalam, Palayam, Statue, Thampanoor, Pattom &amp; Ambalamukku.
          </p>
        </div>
        <Link
          href="/areas/peroorkada-marappalam-palayam-thampanoor"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#72be59] hover:text-[#8fd178] shrink-0"
        >
          <span>View route guide</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white/95">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={GUIDE_FAQS} />
      </section>
    </GeoPageShell>
  );
}
