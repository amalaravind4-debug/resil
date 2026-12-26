import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { ReviewStats } from "@/lib/schema";

export default function SiteFooter({
  reviewStats,
}: {
  reviewStats?: ReviewStats;
}) {
  const rating = reviewStats?.rating ?? siteConfig.location.telemetry.rating;
  const reviewCount =
    reviewStats?.reviewCount ?? siteConfig.location.telemetry.reviewCount;
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080a] py-12 px-4 sm:px-6 pb-24 lg:pb-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="relative h-8 w-8 shrink-0">
                <Image
                  src="/images/resilience-logo.png"
                  alt="Resilience Reading Room"
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-white/95">
                  {siteConfig.brand.name}
                </p>
                <p className="text-[11px] text-white/50">
                  India&apos;s First AI Integrated Reading Room
                </p>
              </div>
            </Link>
            <p className="text-xs text-white/60 leading-relaxed max-w-sm">
              {siteConfig.location.fullAddressDisplay}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <a
                href={siteConfig.urls.whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{siteConfig.location.displayPhone}</span>
              </a>
              <span className="text-white/20">·</span>
              <a
                href={siteConfig.urls.bookMyCabin.branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                BookMyCabin
              </a>
              <span className="text-white/20">·</span>
              <a
                href={siteConfig.urls.google.businessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
              >
                Maps &amp; Reviews
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h3 className="font-semibold text-white/90">Pages</h3>
            <ul className="space-y-2 text-white/60">
              <li>
                <Link href="/plans-and-pricing" className="hover:text-white transition-colors">
                  Plans &amp; Live Pricing
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors">
                  Facilities &amp; Specs
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-white transition-colors">
                  Reviews ({rating}★ · {reviewCount})
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white transition-colors">
                  Trivandrum Study Guides
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <h3 className="font-semibold text-white/90">Catchment &amp; Exam Hubs</h3>
            <ul className="space-y-2 text-white/60">
              <li>
                <Link
                  href="/kuravankonam-study-cabins"
                  className="hover:text-white transition-colors"
                >
                  Kuravankonam Market Road Cabins
                </Link>
              </li>
              <li>
                <Link
                  href="/best-reading-room-thiruvananthapuram"
                  className="hover:text-white transition-colors"
                >
                  Best Reading Room Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/kowdiar-pattom-plamood-ambalamukku"
                  className="hover:text-white transition-colors"
                >
                  Kowdiar, Pattom &amp; Plammoodu Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/peroorkada-marappalam-palayam-thampanoor"
                  className="hover:text-white transition-colors"
                >
                  Peroorkada, Palayam &amp; Thampanoor Routes
                </Link>
              </li>
              <li>
                <Link
                  href="/exams/upsc-kas-study-hall-trivandrum"
                  className="hover:text-white transition-colors"
                >
                  UPSC &amp; KAS Study Hall
                </Link>
              </li>
              <li>
                <Link
                  href="/exams/neet-pg-kpsc-ca-reading-room"
                  className="hover:text-white transition-colors"
                >
                  NEET-PG, KPSC, CA &amp; Remote Work
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-white/40">
          <p>&copy; {new Date().getFullYear()} {siteConfig.brand.name} · Thiruvananthapuram</p>
          <div className="flex items-center gap-3">
            <a href="/llms.txt" className="hover:text-white/75 transition-colors">
              llms.txt
            </a>
            <span>·</span>
            <a href="/sitemap.xml" className="hover:text-white/75 transition-colors">
              sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
