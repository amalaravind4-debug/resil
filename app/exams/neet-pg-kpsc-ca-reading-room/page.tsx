import type { Metadata } from "next";
import NextImage from "next/image";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import type { FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "NEET-PG, KPSC, CA & Remote Work Cabins",
  description:
    "24/7 quiet AC study cabins in Kuravankonam, Kowdiar for NEET-PG, FMGE, KPSC, CA, GATE & remote work: fiber Wi-Fi, desk sockets, inverter backup from ₹800/mo.",
  path: "/exams/neet-pg-kpsc-ca-reading-room",
  ogDescription:
    "24/7 quiet AC study cabins in Kuravankonam with individual desk sockets, dual-band fiber Wi-Fi, recline spacing, and flexible passes from ₹800/mo.",
});

const COHORTS = [
  {
    name: "NEET-PG & FMGE Doctors",
    detail:
      "Uninterrupted late-night cabin hours, steady 13h daytime AC, and high-speed dual-band Wi-Fi for online QBank practice and medical video lecture revisions.",
  },
  {
    name: "Kerala PSC, SSC & Banking",
    detail:
      "Strict hall silence within our 50–150 seat design paired with ₹0.85/page bulk self-print for rank-file PDFs and daily practice sheets.",
  },
  {
    name: "CA, CMA, ACCA & GATE",
    detail:
      "Ergonomic lumbar mesh chair, 4000K eye-friendly LED desk bar, and dedicated desk socket for full-day marathon problem solving.",
  },
  {
    name: "Remote Professionals & Writers",
    detail:
      "Quiet focus away from busy coffee shops: predictable monthly cabin pricing from ₹1,600–₹1,800/mo, closed-door dining room, and enclosed Discussion Room for quick calls.",
  },
];

const CABIN_PHOTOS = [
  {
    src: "/gallery/resilience-cabins-side-perspective.jpg",
    alt: "Row of acoustic side-partitioned wooden study cabins with overhead lockers and ergonomic chairs at Resilience Reading Room, Kuravankonam",
    caption: "Acoustic wooden side partitions, lockable overhead cabinets, and spine-support mesh chairs across 130 cabins.",
  },
  {
    src: "/gallery/resilience-study-hall-aisle.jpg",
    alt: "Quiet AC study hall aisle at Resilience Reading Room, Market Road, Kuravankonam, Thiruvananthapuram",
    caption: "24/7 inverter-backed floor with 13-hour split AC (8:30 AM – 9:30 PM) and dual-band fiber Wi-Fi.",
  },
];

const EXAM_COHORT_FAQS: FAQItem[] = [
  {
    question: "Are laptops, online lectures, and quiet remote work allowed in every cabin?",
    answer:
      "Yes. Unlike restricted public halls, laptops and tablets are welcomed at all 130 cabins with free dual-band fiber Wi-Fi, an individual surge-protected power socket, and 4000K anti-glare desk lighting.",
  },
  {
    question: "Can NEET-PG, FMGE, and CA students study past midnight or early in the morning?",
    answer:
      "Yes. Resilience Reading Room on Market Road, Kuravankonam is open 24/7 year-round with silent inverter backup and indoor CCTV, while split AC runs 13 hours daily from 8:30 AM to 9:30 PM.",
  },
  {
    question: "Where can remote workers or exam groups take a short call or discussion?",
    answer:
      "Step into our partitioned Discussion Room—equipped with its own dedicated Wi-Fi router and table power plugs—while the main 130-cabin floor stays strictly silent.",
  },
  {
    question: "What membership passes are available if I only need 4 hours a day or a full cabin?",
    answer:
      "Synced live via BookMyCabin: 4-Hour Daily Pass ₹800/mo, Monthly Temporary Pass ₹1,200/mo, Dedicated Monthly Cabin ₹1,800/mo, and Super Saver Quarterly ₹4,800 for 3 months (₹1,600/mo effective).",
  },
];

export default function NeetPgKpscCaPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "NEET-PG, KPSC, CA & Remote Work",
          path: "/exams/neet-pg-kpsc-ca-reading-room",
        },
      ]}
      eyebrow="Medical, Finance, PSC & Deep Work · Kowdiar"
      title="Reading room for NEET-PG, KPSC, CA &amp; focused remote work"
      directAnswer="Open 24/7 at TC 24/1816-4, Market Road, Kuravankonam, Resilience Reading Room supports NEET-PG, FMGE, Kerala PSC, CA, GATE learners, and remote professionals needing quiet Wi-Fi and dependable desk power. Unlike noisy cafes or restricted public halls, laptops are welcome across all 130 cabins with dedicated sockets, 13-hour AC, inverter backup, and flexible plans starting at ₹800/month."
      faqs={EXAM_COHORT_FAQS}
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {COHORTS.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-2"
          >
            <h2 className="text-base font-semibold text-[#72be59]">
              {item.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Inside the 24/7 Kuravankonam Study Cabins
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {CABIN_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] overflow-hidden"
            >
              <div className="relative aspect-square w-full bg-[#25221e]">
                <NextImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#b4ac9f] border-t border-[#efe9de]/[0.08]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-[#efe9de]">
          NEET-PG, KPSC, CA &amp; Remote Work FAQs
        </h2>
        <FaqAccordion items={EXAM_COHORT_FAQS} />
      </section>
    </GeoPageShell>
  );
}
