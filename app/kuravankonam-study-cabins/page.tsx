import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, type FAQItem } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Reading Room on Market Road, Kuravankonam | Resilience Reading Room",
  description:
    "Quiet 24/7 AC reading room at TC 24/1816-4, Market Road, Kuravankonam, Kowdiar 695003 (~320m from Kuravankonam Junction). Deliberately capped within 50–150 seats for distraction-free study.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/kuravankonam-study-cabins`,
  },
  openGraph: {
    title: "24/7 Reading Room on Market Road, Kuravankonam | Resilience",
    description:
      "129 study cabins within a 50–150 seat zero-distraction design on Market Road, Kuravankonam 695003. Above-ground floor, 13h AC, and back-and-spine ergonomic chairs.",
    url: `${siteConfig.urls.siteUrl}/kuravankonam-study-cabins`,
  },
};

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
      directAnswer="Located at TC 24/1816-4, Market Road, Kuravankonam (~320m from Kuravankonam Junction, Kowdiar P.O.), Resilience Reading Room stays deliberately within our 50–150 seat distraction-free standard (~130 cabins total). Open 24/7 with 13-hour daily AC, live BookMyCabin seat selection, and plans starting from ₹800/month."
      faqs={LOCAL_FAQS}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          Walking &amp; Neighborhood Proximity
        </h2>
        <div className="rounded-xl border border-white/[0.08] bg-[#111318] divide-y divide-white/[0.08]">
          {LANDMARKS.map((item) => (
            <div
              key={item.landmark}
              className="px-4 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
            >
              <span className="text-white/85 font-medium">{item.landmark}</span>
              <span className="font-mono text-xs text-emerald-400 shrink-0">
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
