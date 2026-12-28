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
  { href: "/student-partnership-programme", label: "Student Partnership Programme" },
  { href: "/facilities", label: "Facilities & Specs" },
  { href: "/reviews", label: "Student Reviews" },
  { href: "/kuravankonam-study-cabins", label: "Kuravankonam Location" },
  { href: "/areas/kowdiar-pattom-plamood-ambalamukku", label: "Kowdiar & Pattom Routes" },
  {
    href: "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
    label: "Medical College & Ulloor Routes",
  },
  {
    href: "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
    label: "Vazhuthacaud & Sasthamangalam Routes",
  },
  { href: "/areas/peroorkada-marappalam-palayam-thampanoor", label: "City-Wide Routes" },
  { href: "/exams/upsc-kas-study-hall-trivandrum", label: "UPSC & KAS Cabins" },
  { href: "/exams/neet-pg-kpsc-ca-reading-room", label: "NEET-PG, KPSC & CA Cabins" },
  {
    href: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
    label: "Public Libraries vs Paid Cabins",
  },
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
    pageDescription: directAnswer,
    breadcrumbs,
    faqs,
  });
  const { bookMyCabin, whatsapp, google } = siteConfig.urls;

  return (
    <div className="min-h-screen bg-[#161513] text-[#efe9de]">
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
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#8f877b]"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.path}>
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#efe9de]/30" />}
                  {isLast ? (
                    <span className="text-[#efe9de] font-medium">{crumb.name}</span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="hover:text-[#efe9de] transition-colors"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Page Header & 40-70 Word Answer-First Direct Block */}
          <header className="pb-10 border-b border-[#efe9de]/[0.08]">
            <span className="text-xs font-mono text-[#72be59]">
              {eyebrow}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[#efe9de]">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#b4ac9f] leading-relaxed max-w-3xl">
              {directAnswer}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={bookMyCabin.branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#efe9de] px-4 py-2 text-xs font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors"
              >
                <span>Open 130-Seat BookMyCabin Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href={whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#72be59]/35 bg-[#72be59]/10 px-4 py-2 text-xs font-medium text-[#8fd178] hover:bg-[#72be59]/15 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#72be59]" strokeWidth={1.5} />
                <span>WhatsApp {siteConfig.location.displayPhone}</span>
              </a>
              <a
                href={google.mapsDirectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#efe9de]/[0.12] bg-[#1c1a18] px-3.5 py-2 text-xs font-medium text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-[#72be59]" strokeWidth={1.5} />
                <span>Market Rd, Kuravankonam</span>
              </a>
            </div>
          </header>

          {/* Main Page Content */}
          <div className="pt-10 space-y-12">{children}</div>

          {/* Contextual Related Pages */}
          <nav
            aria-label="Related pages"
            className="mt-14 pt-8 border-t border-[#efe9de]/[0.08]"
          >
            <p className="text-xs font-mono text-[#8f877b] mb-3">
              Explore more at Resilience Reading Room
            </p>
            <div className="flex flex-wrap gap-2">
              {RELATED_PAGES.filter((p) => p.href !== currentPath).map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="rounded-lg border border-[#efe9de]/[0.08] bg-[#1c1a18] px-3 py-1.5 text-xs text-[#b4ac9f] hover:border-[#efe9de]/20 hover:text-[#efe9de] transition-colors"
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
