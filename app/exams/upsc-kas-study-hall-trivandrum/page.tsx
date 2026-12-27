import type { Metadata } from "next";
import NextImage from "next/image";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import type { FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "UPSC & KAS Silent Study Hall in Trivandrum",
  description:
    "Focused UPSC & KAS study cabins in Kuravankonam, Trivandrum: 130 quiet wooden booths, lockable Mains storage, 13h AC, Bookiementor (TES) & ₹0.85/pg print.",
  path: "/exams/upsc-kas-study-hall-trivandrum",
  ogDescription:
    "50–150 seat zero-distraction study hall (130 cabins) in Kuravankonam with spine-focused ergonomic chairs, lockable storage, and ₹0.85/pg QR printing.",
});

const UPSC_FEATURES = [
  {
    title: "50–150 Seat Distraction-Free Scale",
    detail:
      "We limit every branch we operate or plan strictly within 50–150 seats (130 cabins in Kuravankonam) so hall movement stays calm without oversized crowd noise.",
  },
  {
    title: "Lockable Two-Door Storage for Mains Books",
    detail:
      "Keep heavy core textbooks, test-series binders, newspapers, and laptop accessories secured inside your overhead two-door locker instead of carrying heavy bags daily.",
  },
  {
    title: "₹0.85/Page Self-Service PDF Printing",
    detail:
      "Print current affairs compilations, monthly notes, and UPSC Prelims/Mains mock booklets over Wi-Fi on our on-site Konica Minolta bizhub 195 station.",
  },
  {
    title: "Bookiementor (TES) Daily Goal Structure",
    detail:
      "Pair physical study discipline with Bookiementor (TES) revision planning and Bookie AI (BMC) fast cabin support.",
  },
];

const UPSC_PHOTOS = [
  {
    src: "/gallery/resilience-cabin-storage-locker.jpg",
    alt: "Wooden UPSC and KAS study cabin with open lockable two-door overhead cabinet, LED strip light, and lumbar ergonomic chair at Resilience Reading Room",
    caption: "Dedicated two-door lockable overhead locker for standard textbooks, Mains notes, and answer sheets.",
  },
  {
    src: "/gallery/resilience-printing-scanning-station.jpg",
    alt: "On-site Konica Minolta bizhub 195 self-service QR printing and scanning station at Resilience Reading Room, Kuravankonam",
    caption: "Konica Minolta bizhub 195 self-print over Resilience Wi-Fi via UPI from ₹0.85/page (>20 duplex pages).",
  },
];

const UPSC_FAQS: FAQItem[] = [
  {
    question: "Why does a 130-cabin cap matter for UPSC and KAS answer-writing focus?",
    answer:
      "Large 200+ seat study halls suffer from constant footfall and door noise. Capping our above-ground Kuravankonam floor within 50–150 seats (130 wooden cabins) keeps silent answer-writing and mock-test blocks calm from morning through late night.",
  },
  {
    question: "Can I store UPSC/KAS textbooks and test-series binders overnight at my cabin?",
    answer:
      "Yes. Dedicated cabin plans (Monthly Seat ₹1,800/mo or Super Saver ₹4,800 for 3 months) include a lockable two-door overhead cabinet right above your desk so you do not have to haul heavy books daily.",
  },
  {
    question: "How does the on-site ₹0.85/page QR printing work for current affairs and mock papers?",
    answer:
      "Connect to Resilience Wi-Fi, scan the QR code at our Konica Minolta bizhub 195 station, upload your PDF/JPEG files, and pay by UPI. Bulk double-sided prints (>20 pages) cost ₹0.85/page.",
  },
  {
    question: "Is there a separate room for peer Mains discussions or mock interviews?",
    answer:
      "Yes. Our partitioned Discussion Room—equipped with a dedicated Wi-Fi router and table power plugs—plus our Closed-Door Dining Space and Prayer Room stay completely outside the silent reading hall.",
  },
];

export default function UpscKasStudyHallPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "UPSC & KAS Study Hall",
          path: "/exams/upsc-kas-study-hall-trivandrum",
        },
      ]}
      eyebrow="Civil Services Preparation · Market Road 695003"
      title="UPSC &amp; KAS quiet study cabins in Kuravankonam"
      directAnswer="Resilience Reading Room at TC 24/1816-4, Market Road, Kuravankonam gives UPSC and Kerala Administrative Service (KAS) aspirants in Thiruvananthapuram private wooden cabins kept intentionally within a 50–150 seat range (130 cabins total) for zero distraction. Every desk includes acoustic side panels, a lockable overhead book cabinet, 13-hour daily AC (8:30 AM – 9:30 PM), 24/7 access, ₹0.85/page QR note printing, and Bookiementor (TES)."
      faqs={UPSC_FAQS}
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {UPSC_FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-2"
          >
            <h2 className="text-base font-semibold text-[#efe9de]">{f.title}</h2>
            <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
              {f.detail}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Cabin Storage &amp; On-Site Print Station
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {UPSC_PHOTOS.map((photo) => (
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
          UPSC &amp; KAS Study Hall FAQs
        </h2>
        <FaqAccordion items={UPSC_FAQS} />
      </section>
    </GeoPageShell>
  );
}
