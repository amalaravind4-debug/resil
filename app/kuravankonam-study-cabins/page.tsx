import type { Metadata } from "next";
import NextImage from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "24/7 Reading Room on Market Road, Kuravankonam",
  description:
    "Quiet 24/7 AC reading room on Market Road, Kuravankonam, Kowdiar 695003 (~320m from junction). 130 private wooden study cabins, 13h AC & fiber Wi-Fi.",
  path: "/kuravankonam-study-cabins",
  ogDescription:
    "130 study cabins within a 50–150 seat zero-distraction design on Market Road, Kuravankonam 695003. Above-ground floor, 13h AC, and back-and-spine ergonomic chairs.",
  ogImage: {
    url: "/gallery/resilience-exterior-signboard.jpg",
    width: 1200,
    height: 900,
    alt: "Resilience Reading Room exterior signboard on Market Road, Kuravankonam, Thiruvananthapuram",
  },
});

const LANDMARKS = [
  { landmark: "Market Road Entrance (TC 24/1816-4)", proximity: "Branch location" },
  { landmark: "Kuravankonam Junction", proximity: "~320m walk" },
  { landmark: "Local IAS Coaching Corridor", proximity: "Walking catchment" },
  { landmark: "Student PGs & Hostels (Kuravankonam)", proximity: "Adjacent residential blocks" },
  { landmark: "Kowdiar & Charachira", proximity: "3–5 min" },
];

const LOCAL_FAQS: FAQItem[] = [
  {
    question: "Why just 130 cabins?",
    answer:
      "We needed to ensure that students will not get distracted, and our study spaces—affiliated or future ones we plan—will have only a range of 50–150 seats, which we feel is ideal for a distraction-free environment.",
  },
  {
    question: "Why is Resilience Reading Room not on the ground floor?",
    answer:
      "Aspirants on a ground floor often tend to walk outside repeatedly between breaks. Staying above ground level helps reduce unnecessary exits and preserves deep study momentum.",
  },
  {
    question: "Why do Aspirants in Kuravankonam choose a private Market Road cabin?",
    answer:
      "Members get an isolated 24/7 seat away from crowded institute hallways, 13-hour AC (8:30 AM – 9:30 PM), lockable overhead book cabinets, exhaust-ventilated washrooms, and ₹0.85/page QR PDF printing.",
  },
  {
    question: "Is 2-wheeler parking available on Market Road?",
    answer:
      "Yes. On-site two-wheeler parking is available along with CCTV monitoring and late-night access for aspirants staying in nearby Kuravankonam hostels.",
  },
];

export default function KuravankonamStudyCabinsPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Kuravankonam Study Cabins", path: "/kuravankonam-study-cabins" },
      ]}
      eyebrow="Kuravankonam Catchment · PIN 695003"
      title="24/7 reading room on Market Road, Kuravankonam"
      directAnswer="Located at TC 24/1816-4, Market Road, Kuravankonam (~320m from Kuravankonam Junction, Kowdiar P.O.), Resilience Reading Room is a quiet 24/7 self-study library capped within our 50–150 seat distraction-free standard (130 cabins total) with 13-hour daily AC, live BookMyCabin seat selection, and plans starting from ₹800/month."
      faqs={LOCAL_FAQS}
    >
      <section className="grid gap-6 md:grid-cols-12 items-center">
        <div className="md:col-span-6 relative aspect-[4/3] overflow-hidden rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
          <NextImage
            src="/gallery/resilience-exterior-signboard.jpg"
            alt="Resilience Reading Room signboard on Market Road, Kuravankonam, Thiruvananthapuram"
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover"
          />
        </div>
        <div className="md:col-span-6 space-y-3">
          <h2 className="text-xl font-semibold text-white/95">
            Finding Market Road from Kuravankonam Junction
          </h2>
          <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
            Turn off Kuravankonam Junction onto Market Road (Kowdiar P.O., Thiruvananthapuram 695003) and walk roughly 320m past the residential stretch. Our above-ground self-study library floor keeps street traffic and ground-floor footfall outside so UPSC, KAS, NEET-PG, KPSC, CA, and remote-work members can settle into long, unbroken focus blocks.
          </p>
          <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
            Dedicated two-wheeler parking, closed-door dining, a quiet prayer room, and a partitioned discussion room sit separately from the silent wooden-cabin hall. Need a long-term seat? Explore our{" "}
            <Link
              href="/student-partnership-programme"
              className="text-[#72be59] hover:text-[#8fd178] underline underline-offset-4"
            >
              Student Partnership Programme
            </Link>{" "}
            or compare{" "}
            <Link
              href="/plans-and-pricing"
              className="text-[#72be59] hover:text-[#8fd178] underline underline-offset-4"
            >
              live BookMyCabin plans
            </Link>
            .
          </p>
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178]"
          >
            <span>Inspect all 130-cabin specs &amp; gallery</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          Walking &amp; Neighborhood Proximity
        </h2>
        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
          {LANDMARKS.map((item) => (
            <div
              key={item.landmark}
              className="px-4 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
            >
              <span className="text-white/85 font-medium">{item.landmark}</span>
              <span className="font-mono text-xs text-[#72be59] shrink-0">
                {item.proximity}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white/95">
          Kuravankonam Catchment FAQs
        </h2>
        <FaqAccordion items={LOCAL_FAQS} />
      </section>
    </GeoPageShell>
  );
}
