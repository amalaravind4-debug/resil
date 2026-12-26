import React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, MapPin, MessageCircle } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileBookingBar from "@/components/MobileBookingBar";
import { siteConfig, type FAQItem, type PricingPlan } from "@/lib/site-config";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { fetchGoogleReviewsLive, type GoogleReviewItem } from "@/lib/google-reviews";
import { buildPageGraph, type BreadcrumbItem, type ReviewStats } from "@/lib/schema";

const RELATED_PAGES = [
  { href: "/best-reading-room-thiruvananthapuram", label: "Best Reading Room Guide" },
  { href: "/plans-and-pricing", label: "Plans & Live Pricing" },
  { href: "/facilities", label: "Facilities & Specs" },
  { href: "/reviews", label: "Student Reviews" },
  { href: "/kuravankonam-study-cabins", label: "Kuravankonam Location" },
  { href: "/areas/peroorkada-marappalam-palayam-thampanoor", label: "City-Wide Routes" },
  { href: "/exams/upsc-kas-study-hall-trivandrum", label: "UPSC & KAS Cabins" },
  { href: "/guides", label: "All Study Guides" },
];

interface GeoPageShellProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  directAnswer: string;
  faqs?: FAQItem[];
  plans?: PricingPlan[];
  includeAggregateRating?: boolean;
  reviewStats?: ReviewStats;
  reviews?: GoogleReviewItem[];
  children: React.ReactNode;
}

export default async function GeoPageShell({
  breadcrumbs,
  eyebrow,
  title,
  directAnswer,
  faqs,
  plans,
  includeAggregateRating = false,
  reviewStats,
  reviews,
  children,
}: GeoPageShellProps) {
  const [resolvedPlans, resolvedReviewStats] = await Promise.all([
    plans ? Promise.resolve(plans) : fetchBookMyCabinLivePlans().then((r) => r.plans),
    reviewStats
      ? Promise.resolve(reviewStats)
      : fetchGoogleReviewsLive().then((r) => ({
          rating: r.rating,
          reviewCount: r.reviewCount,
        })),
  ]);
  const currentPath = breadcrumbs[breadcrumbs.length - 1]?.path ?? "/";
  const pageGraph = buildPageGraph({
    plans: resolvedPlans,
    includeAggregateRating,
    reviewStats: resolvedReviewStats,
    reviews: includeAggregateRating ? reviews : undefined,
    pagePath: currentPath,
    pageTitle: title,
    breadcrumbs,
    faqs,
  });
  const { bookMyCabin, whatsapp, google } = siteConfig.urls;

  return (
    <div className="min-h-screen bg-[#090a0d] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageGraph),
        }}
      />

      <SiteHeader />

      <main className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Visible Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/50"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.path}>
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/30" />}
                  {isLast ? (
                    <span className="text-white/85 font-medium">{crumb.name}</span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Page Header & 40-70 Word Answer-First Direct Block */}
          <header className="pb-10 border-b border-white/[0.08]">
            <span className="text-xs font-medium text-emerald-400">
              {eyebrow}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
              {directAnswer}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={bookMyCabin.branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
              >
                <span>Open 130-Seat BookMyCabin Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/15 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>WhatsApp {siteConfig.location.displayPhone}</span>
              </a>
              <a
                href={google.mapsDirectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/75 hover:text-white transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                <span>Market Rd, Kuravankonam</span>
              </a>
            </div>
          </header>

          {/* Main Page Content */}
          <div className="pt-10 space-y-12">{children}</div>

          {/* Contextual Related Pages */}
          <nav
            aria-label="Related pages"
            className="mt-14 pt-8 border-t border-white/[0.08]"
          >
            <p className="text-xs font-medium text-white/50 mb-3">
              Explore more at Resilience Reading Room
            </p>
            <div className="flex flex-wrap gap-2">
              {RELATED_PAGES.filter((p) => p.href !== currentPath).map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="rounded-lg border border-white/[0.08] bg-[#111318] px-3 py-1.5 text-xs text-white/75 hover:border-white/20 hover:text-white transition-colors"
                >
                  {page.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>

      <SiteFooter reviewStats={resolvedReviewStats} />
      <MobileBookingBar />
    </div>
  );
}
