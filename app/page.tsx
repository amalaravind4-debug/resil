import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Droplets,
  Heart,
  MapPin,
  MessageCircle,
  Star,
  Users,
  Wifi,
  Wind,
  X,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import CabinScrollExperience from "@/components/CabinScrollExperience";
import AiEcosystemSection from "@/components/AiEcosystemSection";
import DualRoomPanExperience from "@/components/DualRoomPanExperience";
import QrPrintExperience from "@/components/QrPrintExperience";
import TheSpaceGallery from "@/components/TheSpaceGallery";
import LivePricingSection from "@/components/LivePricingSection";
import LiveSeatAvailabilityBadge from "@/components/LiveSeatAvailabilityBadge";
import FaqAccordion from "@/components/FaqAccordion";
import SiteFooter from "@/components/SiteFooter";
import MobileBookingBar from "@/components/MobileBookingBar";
import { siteConfig, type Facility } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";
import { buildPageGraph } from "@/lib/schema";

export const revalidate = 1800;

const FACILITY_ICONS: Record<
  Facility["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  wind: Wind,
  clock: Clock,
  wifi: Wifi,
  droplets: Droplets,
  users: Users,
  heart: Heart,
};

export default async function Page() {
  const { bookMyCabin, whatsapp, google } = siteConfig.urls;
  const [livePlansData, liveReviews] = await Promise.all([
    fetchBookMyCabinLivePlans(),
    fetchGoogleReviewsLive(),
  ]);
  const reviewStats = {
    rating: liveReviews.rating,
    reviewCount: liveReviews.reviewCount,
  };
  const pageGraphJsonLd = buildPageGraph({
    plans: livePlansData.plans,
    includeAggregateRating: true,
    reviewStats,
    faqs: siteConfig.faqs,
  });

  return (
    <div className="min-h-screen bg-[#090a0d] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraphJsonLd) }}
      />
      <SiteHeader />

      <main>
        {/* 1. Original Framer Motion 80-Frame Cabin Disassembly */}
        <CabinScrollExperience reviewStats={reviewStats} />

        {/* 2. India's First AI Integrated Reading Room (Conversational Mascots) */}
        <AiEcosystemSection />

        {/* 3. Side-by-Side Scroll & Swipe Room Walkthrough: Discussion & Dining */}
        <DualRoomPanExperience />

        {/* 4. Scroll & Auto-Moving QR Self-Print Showcase */}
        <QrPrintExperience />

        {/* 5. Verified On-Site Photo Gallery */}
        <TheSpaceGallery />

        {/* 6. Core Amenities & Verified Google Rating */}
        <section
          id="amenities"
          className="scroll-mt-16 border-t border-white/[0.08] bg-[#0c0e13]"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-xs font-medium text-white/50">Amenities</span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
                  Built for long study hours
                </h2>
              </div>
              <Link
                href="/facilities"
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>Full facility specs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.facilities.map((item) => {
                const Icon = FACILITY_ICONS[item.iconName];
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/[0.08] bg-[#111318] p-5 flex items-start gap-3.5"
                  >
                    <div className="mt-0.5 h-8 w-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white/95">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/60 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#111318] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <Link
                href="/reviews"
                className="space-y-1 group"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <Star className="h-3.5 w-3.5 fill-emerald-400" />
                  <span className="group-hover:underline">
                    {liveReviews.rating} Rating ({liveReviews.reviewCount} Google reviews)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/75">
                  &ldquo;{liveReviews.featuredReview}&rdquo;
                </p>
              </Link>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <LiveSeatAvailabilityBadge />
                <a
                  href={bookMyCabin.branchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors shrink-0"
                >
                  <span>Live 130-Seat Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Local Reading Room Comparison (Non-Resilience Names Masked) */}
        <section
          id="comparison"
          className="scroll-mt-16 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
        >
          <div className="mb-6">
            <span className="text-xs font-medium text-white/50">Local Comparison</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
              How Resilience compares
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-white/60">
              Kowdiar and Kuravankonam corridor overview.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111318]">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="border-b border-white/[0.08] bg-white/[0.02] text-white/75">
                <tr>
                  <th className="px-4 py-3 font-medium">Reading Room</th>
                  <th className="px-4 py-3 font-medium">Hours &amp; AC</th>
                  <th className="px-4 py-3 font-medium">Live Map</th>
                  <th className="px-4 py-3 font-medium">Air &amp; Washrooms</th>
                  <th className="px-4 py-3 font-medium">4-Hr Pass</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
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
                      <div className="flex items-center gap-2">
                        {row.isResilience && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        )}
                        <span
                          className={
                            row.isResilience
                              ? "font-semibold text-emerald-400"
                              : "font-medium text-white/90"
                          }
                        >
                          {row.name}
                        </span>
                      </div>
                      <span className="block text-[11px] font-mono text-white/45 mt-0.5">
                        {row.pinLabel}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3.5 ${
                        row.isResilience ? "text-emerald-300 font-medium" : ""
                      }`}
                    >
                      {row.hoursAndAc}
                    </td>
                    <td className="px-4 py-3.5">
                      {row.hasLiveMap ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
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

        {/* 8. Auto-Synced Membership Plans (BookMyCabin) */}
        <LivePricingSection initialData={livePlansData} />

        {/* 9. Location & Transit */}
        <section
          id="location"
          className="scroll-mt-16 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
        >
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="text-xs font-medium text-white/50">Location</span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
                  Market Road, Kuravankonam
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                {siteConfig.location.fullAddressDisplay}
              </p>

              <div className="rounded-lg border border-white/[0.08] bg-[#111318] px-3.5 py-2.5 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block text-[10px] font-mono text-white/45">Hours</span>
                  <span className="text-white/90 font-medium">Open 24/7</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-white/45">Air Conditioning</span>
                  <span className="text-emerald-400 font-medium">8:30 AM – 9:30 PM</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={google.mapsDirectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Google Maps</span>
                </a>

                <a
                  href={whatsapp.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/15 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{siteConfig.location.displayPhone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#111318] divide-y divide-white/[0.08]">
              {siteConfig.transitHubs.map((hub) => (
                <div
                  key={hub.area}
                  className="px-4 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <span className="text-white/85 font-medium">{hub.area}</span>
                  <span className="font-mono text-xs text-emerald-400 shrink-0">
                    {hub.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9.5 Local Catchment & Study Guides Hub */}
        <section
          id="explore-guides"
          className="scroll-mt-16 mx-auto max-w-6xl px-4 py-12 sm:px-6 border-t border-white/[0.08]"
        >
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-medium text-white/50">
                Kuravankonam · Kowdiar Resource Directory
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-white/95">
                Walk routes, exam prep &amp; local comparisons
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>All study guides</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            <Link
              href="/kuravankonam-study-cabins"
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 hover:border-white/20 transition-colors space-y-1"
            >
              <span className="font-mono text-emerald-400 text-[11px]">~320m Walk</span>
              <p className="font-semibold text-white/95">Kuravankonam Market Road Cabins</p>
            </Link>
            <Link
              href="/areas/kowdiar-pattom-plamood-ambalamukku"
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 hover:border-white/20 transition-colors space-y-1"
            >
              <span className="font-mono text-emerald-400 text-[11px]">4–8 Min Radius</span>
              <p className="font-semibold text-white/95">Kowdiar, Pattom, Plammoodu &amp; Ambalamukku</p>
            </Link>
            <Link
              href="/exams/upsc-kas-study-hall-trivandrum"
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 hover:border-white/20 transition-colors space-y-1"
            >
              <span className="font-mono text-emerald-400 text-[11px]">50–150 Seat Standard</span>
              <p className="font-semibold text-white/95">UPSC &amp; KAS Silent Cabin Setup</p>
            </Link>
            <Link
              href="/exams/neet-pg-kpsc-ca-reading-room"
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 hover:border-white/20 transition-colors space-y-1"
            >
              <span className="font-mono text-emerald-400 text-[11px]">Laptop &amp; Wi-Fi</span>
              <p className="font-semibold text-white/95">NEET-PG, KPSC, CA &amp; Remote Work</p>
            </Link>
            <Link
              href="/guides/public-libraries-vs-paid-reading-rooms-trivandrum"
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 hover:border-white/20 transition-colors space-y-1"
            >
              <span className="font-mono text-emerald-400 text-[11px]">Local Guide</span>
              <p className="font-semibold text-white/95">Public Reading Halls vs. Paid Cabins</p>
            </Link>
            <Link
              href="/plans-and-pricing"
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 hover:border-white/20 transition-colors space-y-1"
            >
              <span className="font-mono text-emerald-400 text-[11px]">BookMyCabin Sync</span>
              <p className="font-semibold text-white/95">Live Plans &amp; ₹0.85/pg QR Printing</p>
            </Link>
          </div>
        </section>

        {/* 10. FAQ */}
        <section
          id="faq"
          className="scroll-mt-16 mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
        >
          <div>
            <span className="text-xs font-medium text-white/50">FAQ</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
              Common questions
            </h2>
          </div>

          <FaqAccordion items={siteConfig.faqs} />
        </section>
      </main>

      <SiteFooter reviewStats={reviewStats} />
      <MobileBookingBar />
    </div>
  );
}
