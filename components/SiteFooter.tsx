import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { ReviewStats } from "@/lib/schema";
import { SHOWCASE_MEDIA } from "@/components/showcase/tokens";

export default function SiteFooter({
  reviewStats,
}: {
  reviewStats?: ReviewStats;
}) {
  const rating = reviewStats?.rating ?? siteConfig.location.telemetry.rating;
  const reviewCount =
    reviewStats?.reviewCount ?? siteConfig.location.telemetry.reviewCount;
  return (
    <footer className="border-t border-[#efe9de]/[0.08] bg-[#12110f] text-[#efe9de] py-12 px-4 sm:px-6 pb-24 lg:pb-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="relative h-8 w-8 shrink-0">
                <Image
                  src={SHOWCASE_MEDIA.logo}
                  alt="Resilience Reading Room"
                  fill
                  unoptimized
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-[#efe9de]">
                  {siteConfig.brand.name}
                </p>
                <p className="text-[11px] text-[#8f877b]">
                  India&apos;s first AI integrated reading room
                </p>
              </div>
            </Link>
            <p className="text-xs text-[#b4ac9f] leading-relaxed max-w-sm">
              {siteConfig.location.fullAddressDisplay}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <a
                href={siteConfig.urls.whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#72be59] hover:text-[#8fd178] font-medium transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{siteConfig.location.displayPhone}</span>
              </a>
              <span className="text-[#efe9de]/20">·</span>
              <a
                href={siteConfig.urls.bookMyCabin.branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
              >
                BookMyCabin
              </a>
              <span className="text-[#efe9de]/20">·</span>
              <a
                href={siteConfig.urls.google.businessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
              >
                Maps &amp; Reviews
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h3 className="font-medium text-[#efe9de]">Pages</h3>
            <ul className="space-y-2 text-[#b4ac9f]">
              <li>
                <Link href="/plans-and-pricing" className="hover:text-[#efe9de] transition-colors">
                  Plans &amp; Live Pricing
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#efe9de] transition-colors">
                  Facilities &amp; Specs
                </Link>
              </li>
              <li>
                <Link
                  href="/student-partnership-programme"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Student Partnership Programme
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#efe9de] transition-colors">
                  Reviews ({rating}★ · {reviewCount})
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-[#efe9de] transition-colors">
                  Trivandrum Study Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/public-libraries-vs-paid-reading-rooms-trivandrum"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Public Libraries vs Paid Cabins
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <h3 className="font-medium text-[#efe9de]">Catchment &amp; Exam Hubs</h3>
            <ul className="space-y-2 text-[#b4ac9f]">
              <li>
                <Link
                  href="/kuravankonam-study-cabins"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Kuravankonam Market Road Cabins
                </Link>
              </li>
              <li>
                <Link
                  href="/best-reading-room-thiruvananthapuram"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Best Reading Room Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/kowdiar-pattom-plamood-ambalamukku"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Kowdiar, Pattom &amp; Plammoodu Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/medical-college-ulloor-kesavadasapuram-murinjapalam"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Medical College, Ulloor &amp; Kesavadasapuram
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/vazhuthacaud-vellayambalam-sasthamangalam"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Vazhuthacaud, Vellayambalam &amp; Sasthamangalam
                </Link>
              </li>
              <li>
                <Link
                  href="/areas/peroorkada-marappalam-palayam-thampanoor"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  Peroorkada, Palayam &amp; Thampanoor Routes
                </Link>
              </li>
              <li>
                <Link
                  href="/exams/upsc-kas-study-hall-trivandrum"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  UPSC &amp; KAS Study Hall
                </Link>
              </li>
              <li>
                <Link
                  href="/exams/neet-pg-kpsc-ca-reading-room"
                  className="hover:text-[#efe9de] transition-colors"
                >
                  NEET-PG, KPSC, CA &amp; Remote Work
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#efe9de]/[0.08] pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#8f877b]">
          <p>&copy; {new Date().getFullYear()} {siteConfig.brand.name} · Thiruvananthapuram</p>
          <div className="flex items-center gap-3 font-mono">
            <Link href="/privacy-policy" className="hover:text-[#efe9de] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <a href="/llms.txt" className="hover:text-[#efe9de] transition-colors">
              llms.txt
            </a>
            <span>·</span>
            <a href="/sitemap.xml" className="hover:text-[#efe9de] transition-colors">
              sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
