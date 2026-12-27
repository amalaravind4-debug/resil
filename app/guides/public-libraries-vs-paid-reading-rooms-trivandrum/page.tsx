import type { Metadata } from "next";
import NextImage from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import type { FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Public Libraries vs Study Cabins in Trivandrum",
  description:
    "Compare public reading halls vs private 24/7 AC cabins at Resilience Reading Room, Kuravankonam: laptops, personal books, desk sockets, Wi-Fi & hours.",
  path: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
  ogDescription:
    "Compare laptops, hours, desk sockets, lockable storage, and 50–150 seat quiet self-study library standards in Kuravankonam.",
  ogImage: {
    url: "/gallery/resilience-cabins-side-perspective.jpg",
    width: 1200,
    height: 900,
    alt: "Side perspective of private wooden study cabins inside Resilience self-study library, Kuravankonam",
  },
});

const COMPARISON_MATRIX = [
  {
    criterion: "Operating Hours",
    publicLib: "Daytime library hours; closed late nights & public holidays",
    resilience: "Open 24/7 year-round with inverter backup",
  },
  {
    criterion: "Laptops & Personal Notes",
    publicLib: "Restrictions on laptops inside AC sections & bringing outside textbooks",
    resilience: "Laptops, tablets, personal notes & reference books welcome at every seat",
  },
  {
    criterion: "Seat Capacity & Focus",
    publicLib: "Unreserved high-footfall public reading rooms",
    resilience: "Capped strictly at 50–150 seats (130 cabins) for a distraction-free environment",
  },
  {
    criterion: "Lockable Storage",
    publicLib: "Personal belongings carried home every evening",
    resilience: "Private numbered cabins with lockable two-door overhead cabinets",
  },
  {
    criterion: "Desk Power & Wi-Fi",
    publicLib: "Shared power sockets and strict public Wi-Fi limits",
    resilience: "Individual desk socket + dual-band fiber Wi-Fi + 4000K task light",
  },
  {
    criterion: "Location & Plans",
    publicLib: "Central civic institutional libraries",
    resilience: "Market Road, Kuravankonam · Passes from ₹800/mo, Dedicated ₹1,600–₹1,800/mo",
  },
];

const GUIDE_FAQS: FAQItem[] = [
  {
    question: "How is a private self-study library different from a public book-lending library?",
    answer:
      "Public libraries focus on cataloging and lending books during daytime civic hours. A private self-study library like Resilience Reading Room focuses on dedicated silent seating: 24/7 access, personal surge-protected desk sockets, dual-band fiber Wi-Fi, laptops welcome inside AC halls, and lockable overhead storage for your own textbooks.",
  },
  {
    question: "Can I bring my laptop, tablet, and outside competitive exam notes?",
    answer:
      "Yes. All 130 cabins at Resilience Reading Room support laptops, online video lectures, personal notes, and reference books inside the 13-hour AC study hall (8:30 AM – 9:30 PM).",
  },
  {
    question: "Which option suits UPSC, KAS, NEET-PG, KPSC, and CA preparation best?",
    answer:
      "Aspirants who study 10–14 hours daily or prefer early-morning/late-night schedules generally gain more consistency from a dedicated 24/7 self-study library cabin with lockable storage, quiet ergonomics, and live online booking on BookMyCabin.",
  },
];

export default function PublicLibrariesVsCabinsGuidePage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Study Guides", path: "/guides" },
        {
          name: "Public Reading Halls vs. Paid Study Cabins",
          path: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
        },
      ]}
      eyebrow="Thiruvananthapuram Aspirant Comparison"
      title="Public reading halls vs. paid private study cabins"
      directAnswer="Public institutional libraries provide traditional daytime book reading with open seating, whereas a private 24/7 self-study library like Resilience Reading Room in Kuravankonam (capped within 50–150 seats for zero distraction, starting at ₹800/mo pass or ₹1,600–₹1,800/mo dedicated seat) welcomes laptops, outside textbooks, lockable storage, personal power outlets, and 13-hour AC."
      faqs={GUIDE_FAQS}
    >
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-white/95">
          Side-by-Side Practical Comparison
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
          <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
            <thead className="border-b border-[#efe9de]/[0.08] bg-white/[0.02] text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Factor</th>
                <th className="px-4 py-3 font-medium">Typical Public Reading Halls</th>
                <th className="px-4 py-3 font-medium text-[#72be59]">
                  Resilience Reading Room (Kuravankonam)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe9de]/[0.08]">
              {COMPARISON_MATRIX.map((row) => (
                <tr key={row.criterion}>
                  <td className="px-4 py-3.5 font-medium text-white/90">
                    {row.criterion}
                  </td>
                  <td className="px-4 py-3.5 text-white/65">{row.publicLib}</td>
                  <td className="px-4 py-3.5 text-[#8fd178]/90 font-medium">
                    {row.resilience}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-12 items-center">
        <div className="md:col-span-6 relative aspect-[4/3] overflow-hidden rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
          <NextImage
            src="/gallery/resilience-cabins-side-perspective.jpg"
            alt="Wooden study cabins inside Resilience self-study library in Kuravankonam, Thiruvananthapuram"
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover"
          />
        </div>
        <div className="md:col-span-6 space-y-3">
          <h2 className="text-xl font-semibold text-white/95">
            When a Paid Self-Study Library Pays for Itself
          </h2>
          <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
            Civic libraries are unbeatable for borrowing rare Malayalam and English literature at minimal annual fees. However, serious exam aspirants and remote workers often lose hours packing textbooks every evening, searching for wall outlets, or adjusting to daytime-only timings.
          </p>
          <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
            A dedicated study library cabin on Market Road, Kuravankonam keeps your desk reserved around the clock with 13-hour split AC (8:30 AM – 9:30 PM), dual-band fiber Wi-Fi, silent inverter backup, exhaust-ventilated washrooms, and ₹0.85/page Konica Minolta bizhub 195 QR self-printing.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium">
            <Link
              href="/plans-and-pricing"
              className="inline-flex items-center gap-1 text-[#72be59] hover:text-[#8fd178]"
            >
              <span>Compare live plans</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/student-partnership-programme"
              className="inline-flex items-center gap-1 text-[#b4ac9f] hover:text-[#efe9de]"
            >
              <span>Student Partnership Programme</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white/95">
          Self-Study Library vs. Public Reading Hall FAQs
        </h2>
        <FaqAccordion items={GUIDE_FAQS} />
      </section>
    </GeoPageShell>
  );
}
