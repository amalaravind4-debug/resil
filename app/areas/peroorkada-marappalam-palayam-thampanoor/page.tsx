import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Reading Room Near Peroorkada, Palayam, Statue & Thampanoor",
  description:
    "Routes and commute guide to Resilience Reading Room (Kuravankonam 695003) from Peroorkada, Parambikonam, Marappalam, Murinjapalam, Palayam, Statue, and Thampanoor in Thiruvananthapuram.",
  path: "/areas/peroorkada-marappalam-palayam-thampanoor",
  ogDescription:
    "Quiet 24/7 AC study cabins on Market Road, Kuravankonam serving Peroorkada, Parambikonam, Marappalam, Murinjapalam, Palayam, Statue & Thampanoor.",
});

const CORRIDOR_FAQS: FAQItem[] = [
  {
    question: "Is there a quiet 24/7 AC reading room near Peroorkada, Parambikonam, and Marappalam?",
    answer:
      "Yes. Resilience Reading Room on Market Road, Kuravankonam (PIN 695003) is directly adjacent to Parambikonam (~1–1.5 km), a short link from Marappalam (~1.5–2 km), and reachable from Peroorkada (~3 km via Ambalamukku) with on-site two-wheeler parking and 24/7 cabin access.",
  },
  {
    question: "How convenient is Kuravankonam from Palayam, Statue, and Thampanoor?",
    answer:
      "Palayam and Statue sit roughly 4.5–5 km away via Nanthankode and Museum/LMS, while Thampanoor (Central Railway Station and KSRTC stand) is about 6 km away. Many UPSC, KAS, and KPSC aspirants switch to Kuravankonam to study inside fixed 130-cabin AC silence away from crowded central junctions.",
  },
  {
    question: "Why do NEET-PG and medical aspirants near Murinjapalam pick Resilience?",
    answer:
      "Murinjapalam connects via Pattom/Kumarapuram (~3 km). Resilience offers 24/7 late-night entry, 13-hour split AC (8:30 AM – 9:30 PM), inverter backup, ergonomic lumbar chairs for 10–14 hour days, lockable overhead storage, and dual-band Wi-Fi for video lectures.",
  },
  {
    question: "How do I check open cabins and prices before visiting?",
    answer:
      "Open the live 130-seat BookMyCabin map online to inspect real-time occupancy and plans starting from ₹800/month, or message +91 82812 08267 on WhatsApp.",
  },
];

export default function ExtendedCorridorsPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Peroorkada, Marappalam, Palayam & Thampanoor",
          path: "/areas/peroorkada-marappalam-palayam-thampanoor",
        },
      ]}
      eyebrow="Thiruvananthapuram City-Wide Corridor Guide"
      title="Reading room near Peroorkada, Parambikonam, Marappalam, Murinjapalam, Palayam, Statue &amp; Thampanoor"
      directAnswer="Resilience Reading Room at TC 24/1816-4, Market Road, Kuravankonam (PIN 695003) connects directly across North and Central Thiruvananthapuram—adjacent to Parambikonam and Marappalam, minutes from Peroorkada and Murinjapalam, and a direct ride from Palayam, Statue, and Thampanoor—with 130 private cabins, 24/7 entry, 13-hour daily AC, and two-wheeler parking."
      faqs={CORRIDOR_FAQS}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          Approximate routes &amp; road corridors to Market Road, Kuravankonam
        </h2>
        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
          {siteConfig.extendedCorridors.map((item) => (
            <div
              key={item.area}
              className="p-4 sm:p-5 grid gap-2 md:grid-cols-12 items-baseline"
            >
              <div className="md:col-span-4 space-y-0.5">
                <p className="text-sm font-semibold text-white/95">{item.area}</p>
                <p className="text-xs font-mono text-[#72be59] tabular-nums">
                  {item.distance}
                </p>
              </div>
              <div className="md:col-span-8 space-y-1">
                <p className="text-xs sm:text-sm text-white/80">{item.route}</p>
                <p className="text-xs text-white/55">{item.fit}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-white/45">
          Distances are approximate city-road estimates from Kuravankonam Junction (~320m from our Market Road entrance).
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/areas/kowdiar-pattom-plamood-ambalamukku"
          className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 hover:border-[#72be59]/45 transition-colors space-y-1.5"
        >
          <span className="text-[11px] font-mono text-[#72be59]">
            Immediate 4–8 min radius
          </span>
          <p className="text-sm font-semibold text-white/95">
            Kowdiar, Pattom, Plammoodu &amp; Ambalamukku guide
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[#72be59] pt-1">
            <span>View guide</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/best-reading-room-thiruvananthapuram"
          className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 hover:border-[#72be59]/45 transition-colors space-y-1.5"
        >
          <span className="text-[11px] font-mono text-[#72be59]">
            Buyer&apos;s checklist
          </span>
          <p className="text-sm font-semibold text-white/95">
            How to choose the best reading room in Trivandrum &amp; Kerala
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[#72be59] pt-1">
            <span>View checklist</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white/95">
          Commuter &amp; Neighborhood FAQs
        </h2>
        <FaqAccordion items={CORRIDOR_FAQS} />
      </section>
    </GeoPageShell>
  );
}
