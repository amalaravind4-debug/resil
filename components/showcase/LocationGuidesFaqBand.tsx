"use client";

import React, { useState } from "react";
import NextImage from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { ReviewStats } from "@/lib/schema";
import { EASE_ARCHITECTURAL, SHOWCASE_MEDIA } from "@/components/showcase/tokens";

const STUDY_GUIDES = [
  {
    href: "/best-reading-room-thiruvananthapuram",
    meta: "7-point guide",
    title: "Best reading room guide — Trivandrum & Kerala",
  },
  {
    href: "/student-partnership-programme",
    meta: "50–70% share",
    title: "Student Partnership Programme",
  },
  {
    href: "/kuravankonam-study-cabins",
    meta: "~320m walk",
    title: "Kuravankonam Market Road cabins",
  },
  {
    href: "/areas/kowdiar-pattom-plamood-ambalamukku",
    meta: "4–8 min radius",
    title: "Kowdiar, Pattom, Plammoodu & Ambalamukku",
  },
  {
    href: "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
    meta: "Medical corridor",
    title: "Medical College, Ulloor & Kesavadasapuram",
  },
  {
    href: "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
    meta: "Central-east",
    title: "Vazhuthacaud, Vellayambalam & Sasthamangalam",
  },
  {
    href: "/areas/peroorkada-marappalam-palayam-thampanoor",
    meta: "City corridors",
    title: "Peroorkada, Marappalam, Palayam & Thampanoor",
  },
  {
    href: "/exams/upsc-kas-study-hall-trivandrum",
    meta: "Exam prep",
    title: "UPSC & KAS silent cabin setup",
  },
  {
    href: "/exams/neet-pg-kpsc-ca-reading-room",
    meta: "Laptop & Wi-Fi",
    title: "NEET-PG, KPSC, CA & remote work",
  },
  {
    href: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
    meta: "Local guide",
    title: "Public reading halls vs paid cabins",
  },
  {
    href: "/facilities",
    meta: "130 cabins · 13h AC",
    title: "Facilities, AC hours & cabin specs",
  },
  {
    href: "/plans-and-pricing",
    meta: "BookMyCabin sync",
    title: "Live plans & ₹0.85/pg QR printing",
  },
];

export default function LocationGuidesFaqBand({
  reviewStats,
}: {
  reviewStats: ReviewStats;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { bookMyCabin, whatsapp, google } = siteConfig.urls;

  return (
    <div className="bg-[#161513] text-[#efe9de] overflow-x-clip">
      {/* Location & Transit Hubs */}
      <section
        id="location"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 grid gap-12 lg:grid-cols-12 items-start">
          <m.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.54, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5 space-y-6 will-change-[transform,opacity]"
          >
            <div className="space-y-2">
              <p className="text-[12px] font-mono text-[#72be59]">
                Location &amp; access
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12]">
                Market Road, Kuravankonam
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#b4ac9f] leading-relaxed">
              {siteConfig.location.fullAddressDisplay}
            </p>

            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-4 text-xs">
              <div>
                <dt className="font-mono text-[#8f877b]">Hours</dt>
                <dd className="mt-1 text-sm font-medium text-[#efe9de]">
                  Open 24/7
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[#8f877b]">Air conditioning</dt>
                <dd className="mt-1 text-sm font-mono text-[#72be59] tabular-nums">
                  8:30 AM – 9:30 PM
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3">
              <a
                href={google.mapsDirectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#efe9de] px-4 text-sm font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                <span>Google Maps</span>
              </a>
              <a
                href={whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#efe9de]/[0.14] px-4 text-sm font-medium text-[#efe9de] hover:bg-[#1c1a18] transition-colors active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-[#72be59]" strokeWidth={1.5} />
                <span>{siteConfig.location.displayPhone}</span>
              </a>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.54, delay: 0.06, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08] will-change-[transform,opacity]"
          >
            {siteConfig.transitHubs.map((hub, idx) => (
              <m.div
                key={hub.area}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.045, 0.25),
                  ease: EASE_ARCHITECTURAL,
                }}
                className="px-5 py-4 flex items-center justify-between gap-4 text-sm"
              >
                <span className="text-[#efe9de]/90">{hub.area}</span>
                <span className="font-mono text-xs text-[#72be59] shrink-0 tabular-nums">
                  {hub.time}
                </span>
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* Local Catchment & Study Guides Directory */}
      <section
        id="guides"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08] bg-[#12110f]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 space-y-8">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.46, ease: EASE_ARCHITECTURAL }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          >
            <div className="space-y-1.5">
              <p className="text-[12px] font-mono text-[#72be59]">
                Nearby areas &amp; study guides
              </p>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em]">
                Directions, exam prep &amp; local guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm text-[#72be59] hover:text-[#8fd178] transition-colors"
            >
              <span>All study guides</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </m.div>

          <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#efe9de]/[0.08]">
            {STUDY_GUIDES.map((guide, idx) => (
              <m.div
                key={guide.href}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: EASE_ARCHITECTURAL,
                }}
                className="border-t border-[#efe9de]/[0.08]"
              >
                <Link
                  href={guide.href}
                  className="group py-5 flex items-baseline justify-between gap-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <span className="block text-[12px] font-mono text-[#8f877b]">
                      {guide.meta}
                    </span>
                    <p className="text-sm font-medium text-[#efe9de] group-hover:text-white transition-colors">
                      {guide.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#8f877b] group-hover:text-[#72be59] shrink-0 transition-[color,transform] duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions (CSS Grid-Row Accordion — zero layout jank) */}
      <section
        id="faq"
        className="scroll-mt-16 border-t border-[#efe9de]/[0.08]"
      >
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28 space-y-8">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.46, ease: EASE_ARCHITECTURAL }}
            className="space-y-1.5"
          >
            <p className="text-[12px] font-mono text-[#72be59]">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em]">
              Common questions
            </h2>
          </m.div>

          <div className="divide-y divide-[#efe9de]/[0.08] border-t border-b border-[#efe9de]/[0.08]">
            {siteConfig.faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <m.div
                  key={item.question}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE_ARCHITECTURAL,
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-medium text-[#efe9de] hover:text-white transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      strokeWidth={1.5}
                      className={`h-4 w-4 text-[#8f877b] shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180 text-[#72be59]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm text-[#b4ac9f] leading-relaxed max-w-3xl">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Master NAP Footer */}
      <footer className="border-t border-[#efe9de]/[0.08] bg-[#12110f] px-4 py-14 sm:px-6 lg:px-8 pb-24 lg:pb-14">
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-3">
              <Link href="/" className="flex items-center gap-3 w-fit">
                <div className="relative h-8 w-8 shrink-0">
                  <NextImage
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
                  <p className="text-[12px] text-[#8f877b]">
                    India&apos;s first AI integrated reading room
                  </p>
                </div>
              </Link>
              <p className="text-xs text-[#b4ac9f] leading-relaxed max-w-sm">
                {siteConfig.location.fullAddressDisplay}
              </p>
              <p className="text-[12px] font-mono text-[#8f877b] tabular-nums">
                8.525861, 76.954972 · ~320m from Kuravankonam Junction
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                <a
                  href={whatsapp.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#72be59] hover:text-[#8fd178] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{siteConfig.location.displayPhone}</span>
                </a>
                <a
                  href={bookMyCabin.branchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
                >
                  BookMyCabin
                </a>
                <a
                  href={google.businessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
                >
                  Maps &amp; reviews
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3 text-xs">
              <h3 className="font-medium text-[#efe9de]">Pages</h3>
              <ul className="space-y-2.5 text-[#b4ac9f]">
                <li>
                  <Link href="/plans-and-pricing" className="hover:text-[#efe9de] transition-colors">
                    Plans &amp; live pricing
                  </Link>
                </li>
                <li>
                  <Link href="/facilities" className="hover:text-[#efe9de] transition-colors">
                    Facilities &amp; specs
                  </Link>
                </li>
                <li>
                  <Link href="/student-partnership-programme" className="hover:text-[#efe9de] transition-colors">
                    Student Partnership Programme
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-[#efe9de] transition-colors tabular-nums">
                    Reviews ({reviewStats.rating} · {reviewStats.reviewCount})
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-[#efe9de] transition-colors">
                    Trivandrum study guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides/public-libraries-vs-paid-reading-rooms-trivandrum"
                    className="hover:text-[#efe9de] transition-colors"
                  >
                    Public libraries vs paid cabins
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-xs">
              <h3 className="font-medium text-[#efe9de]">Catchment &amp; exam hubs</h3>
              <ul className="space-y-2.5 text-[#b4ac9f]">
                <li>
                  <Link href="/best-reading-room-thiruvananthapuram" className="hover:text-[#efe9de] transition-colors">
                    Best reading room guide — Trivandrum &amp; Kerala
                  </Link>
                </li>
                <li>
                  <Link href="/kuravankonam-study-cabins" className="hover:text-[#efe9de] transition-colors">
                    Kuravankonam Market Road cabins
                  </Link>
                </li>
                <li>
                  <Link href="/areas/kowdiar-pattom-plamood-ambalamukku" className="hover:text-[#efe9de] transition-colors">
                    Kowdiar, Pattom &amp; Plammoodu guide
                  </Link>
                </li>
                <li>
                  <Link href="/areas/medical-college-ulloor-kesavadasapuram-murinjapalam" className="hover:text-[#efe9de] transition-colors">
                    Medical College, Ulloor &amp; Kesavadasapuram
                  </Link>
                </li>
                <li>
                  <Link href="/areas/vazhuthacaud-vellayambalam-sasthamangalam" className="hover:text-[#efe9de] transition-colors">
                    Vazhuthacaud, Vellayambalam &amp; Sasthamangalam
                  </Link>
                </li>
                <li>
                  <Link href="/areas/peroorkada-marappalam-palayam-thampanoor" className="hover:text-[#efe9de] transition-colors">
                    Peroorkada, Marappalam, Palayam &amp; Thampanoor
                  </Link>
                </li>
                <li>
                  <Link href="/exams/upsc-kas-study-hall-trivandrum" className="hover:text-[#efe9de] transition-colors">
                    UPSC &amp; KAS study hall
                  </Link>
                </li>
                <li>
                  <Link href="/exams/neet-pg-kpsc-ca-reading-room" className="hover:text-[#efe9de] transition-colors">
                    NEET-PG, KPSC, CA &amp; remote work
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#efe9de]/[0.08] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#8f877b]">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.brand.name} · Thiruvananthapuram
            </p>
            <div className="flex items-center gap-3 font-mono">
              <Link href="/privacy-policy" className="hover:text-[#efe9de] transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <a href="/llms.txt" className="hover:text-[#efe9de] transition-colors">
                llms.txt
              </a>
              <span aria-hidden="true">·</span>
              <a href="/sitemap.xml" className="hover:text-[#efe9de] transition-colors">
                sitemap.xml
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Quiet Mobile Sticky Booking Bar (iOS & Android safe-area aware) */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden border-t border-[#efe9de]/[0.1] bg-[#161513]/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <a
            href={whatsapp.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-[#efe9de]/[0.14] text-xs font-medium text-[#efe9de]"
          >
            <MessageCircle className="h-4 w-4 text-[#72be59]" strokeWidth={1.5} />
            <span>WhatsApp</span>
          </a>
          <a
            href={bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#efe9de] text-xs font-medium text-[#161513]"
          >
            <span>Book seat</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}
