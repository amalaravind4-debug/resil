import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Thiruvananthapuram Study Space Guides & FAQs",
  description:
    "Guides on choosing an ergonomic study chair (back & spine support vs headrest), ideal cabin spacing for leaning back & napping, ground-floor vs above-ground study halls, why Resilience caps at 50–150 seats (130 cabins), and bilingual FAQs.",
  path: "/guides",
  ogDescription:
    "How to pick an ergonomic study chair, ideal cabin recline spacing, above-ground vs ground-floor focus, and Thiruvananthapuram study comparisons.",
});

const DESIGN_PRINCIPLES = [
  {
    question: "Which chair is best for 10+ hour study sessions?",
    answer:
      "Choose an ergonomic mesh chair engineered around lumbar back and spine support rather than a headrest. Headrests encourage slouching at a desk, whereas breathable back support keeps posture neutral for hours while generous rear cabin clearance still lets you lean back smoothly for a brief nap.",
  },
  {
    question: "How much cabin spacing do you need?",
    answer:
      "Each cabin should leave comfortable space behind the desk chair so you can push back cleanly, stretch, or lean back to rest without bumping rear partitions—a spacious layout built into every cabin at Resilience Reading Room.",
  },
  {
    question: "Why above ground floor & only 50–150 seats?",
    answer:
      "Ground-floor halls increase the tendency for aspirants to step outside repeatedly, breaking study flow. Combined with capping branches strictly within 50–150 seats (130 cabins here), an above-ground layout preserves quiet, distraction-free concentration.",
  },
];

const GUIDE_CARDS = [
  {
    href: "/best-reading-room-thiruvananthapuram",
    tag: "Buyer's Guide",
    title: "How to Choose the Best Reading Room in Trivandrum & Kerala",
    summary:
      "7-point benchmark covering seat density caps, 13h AC, spine-support seating, live online booking, masked comparisons, and verified reviews.",
  },
  {
    href: "/areas/peroorkada-marappalam-palayam-thampanoor",
    tag: "City-Wide Routes",
    title: "Peroorkada, Parambikonam, Marappalam, Murinjapalam, Palayam, Statue & Thampanoor",
    summary:
      "Approximate road distances and direct corridors to Market Road, Kuravankonam 695003 from across North and Central Thiruvananthapuram.",
  },
  {
    href: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
    tag: "Comparison Guide",
    title: "Public Reading Halls vs. Paid Private Study Cabins",
    summary:
      "Compare laptop rules in AC rooms, outside book entry, charging ports, fixed lockers, 24/7 access, and monthly fees.",
  },
  {
    href: "/kuravankonam-study-cabins",
    tag: "Local Route",
    title: "Study Cabins on Market Road, Kuravankonam",
    summary:
      "Walking distances from Kuravankonam Junction (~320m), residential hostels, and nearby exam coaching corridors.",
  },
  {
    href: "/areas/kowdiar-pattom-plamood-ambalamukku",
    tag: "Commute Map",
    title: "Kowdiar, Pattom, Plammoodu & Ambalamukku Study Access",
    summary:
      "Estimated travel times across North/Central Thiruvananthapuram neighborhoods with 2-wheeler parking.",
  },
  {
    href: "/plans-and-pricing",
    tag: "Live Tariffs",
    title: "BookMyCabin Plans, Deposits & Self-Print Pricing",
    summary:
      "Live-synced ₹800–₹1,800/mo tariffs alongside Konica Minolta bizhub 195 QR print rates from ₹0.85/page.",
  },
  {
    href: "/exams/upsc-kas-study-hall-trivandrum",
    tag: "Exam Hub",
    title: "UPSC & KAS Silent Study Hall in Trivandrum",
    summary:
      "50–150 seat zero-distraction study cabins, lockable Mains storage, Bookiementor (TES), and ₹0.85/page notes printing.",
  },
  {
    href: "/exams/neet-pg-kpsc-ca-reading-room",
    tag: "Exam & Work Hub",
    title: "NEET-PG, KPSC, CA & Remote Work Cabins",
    summary:
      "24/7 quiet AC cabins with high-speed dual-band Wi-Fi, personal desk sockets, and flexible passes from ₹800/mo.",
  },
];

export default function GuidesIndexPage() {
  const guideFaqs = siteConfig.faqs;

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Study Guides", path: "/guides" },
      ]}
      eyebrow="Thiruvananthapuram Resource Hub"
      title="Local study space guides &amp; FAQs"
      directAnswer="Explore objective Thiruvananthapuram study-space comparisons, why Resilience caps seating strictly within 50–150 seats (130 cabins), Kuravankonam walking routes, exam-specific guides for UPSC, KAS, NEET-PG, KPSC, CA, and bilingual English/Malayalam FAQs for Market Road, Kowdiar 695003."
      faqs={guideFaqs}
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {GUIDE_CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-xl border border-white/[0.08] bg-[#111318] p-5 flex flex-col justify-between gap-4 hover:border-emerald-500/40 transition-colors"
          >
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-emerald-400">
                {card.tag}
              </span>
              <h2 className="text-base font-semibold text-white/95 group-hover:text-white">
                {card.title}
              </h2>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                {card.summary}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
              <span>Read guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          Ergonomic Chair, Cabin Spacing &amp; Focus Standards
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {DESIGN_PRINCIPLES.map((item) => (
            <div
              key={item.question}
              className="rounded-xl border border-white/[0.08] bg-[#111318] p-5 space-y-2"
            >
              <h3 className="text-sm font-semibold text-emerald-400">
                {item.question}
              </h3>
              <p className="text-xs text-white/75 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white/95">
          All Study Space FAQs (English &amp; Malayalam)
        </h2>
        <FaqAccordion items={guideFaqs} />
      </section>
    </GeoPageShell>
  );
}
