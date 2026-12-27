import type { Metadata } from "next";
import NextImage from "next/image";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import type { FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Facilities, 130 Cabins & Wi-Fi Specs",
  description:
    "Verified Resilience Reading Room specs in Kuravankonam: 130 wooden cabins, 13h split AC (8:30 AM–9:30 PM), 24/7 backup, fiber Wi-Fi & ₹0.85/pg QR printing.",
  path: "/facilities",
  ogDescription:
    "Measured reading room specifications in Kuravankonam: 130 cabins, spine-support ergonomic chairs, spacious recline clearance, above-ground hall, 13h AC & RO water.",
  ogImage: {
    url: "/gallery/resilience-study-hall-aisle.jpg",
    width: 1200,
    height: 900,
    alt: "Quiet aisle of 130 private wooden study cabins at Resilience Reading Room, Kuravankonam",
  },
});

const FACILITY_SPEC_ROWS = [
  {
    category: "Curated Seat Capacity",
    spec: "We deliberately keep each Resilience branch—including affiliated or planned future spaces—within 50–150 seats (130 cabins total here) to guarantee a distraction-free environment.",
  },
  {
    category: "Private Cabins & Ergonomics",
    spec: "Wooden study cubicles spaced generously enough to lean back and take a brief nap in our ergonomic chairs—engineered for back and spine support rather than headrests during long study sessions—with acoustic side wings, lockable 2-door overhead locker, book ledge, 4000K task LED light, and individual power socket.",
  },
  {
    category: "Above-Ground Focus",
    spec: "Intentionally positioned above the ground floor to curb the tendency to step outside repeatedly, keeping study blocks uninterrupted.",
  },
  {
    category: "Cooling & Power",
    spec: "13 hours daily split AC (8:30 AM – 9:30 PM) paired with ceiling fans and silent inverter power backup for uninterrupted 24/7 operation.",
  },
  {
    category: "Washrooms & Water",
    spec: "Separate exhaust-ventilated washrooms cleaned daily alongside a multi-stage RO purified drinking water station.",
  },
  {
    category: "Connectivity",
    spec: "Free dual-band high-speed fiber Wi-Fi across the silent hall plus a dedicated wall router and desk sockets inside the partitioned Discussion Room.",
  },
  {
    category: "Separated Zones",
    spec: "Acoustic-isolated silent study hall separated from an enclosed Discussion Room, closed-door Dining Space, and quiet Prayer Room.",
  },
  {
    category: "AI & Self-Service Print",
    spec: "India's first AI integrated reading room with Bookie AI (BMC) and Bookiementor (TES), plus an on-site Konica Minolta bizhub 195 QR printer from ₹0.85/page.",
  },
  {
    category: "Access & Security",
    spec: "Open 24/7 year-round with indoor CCTV monitoring and dedicated on-site two-wheeler parking off Market Road, Kuravankonam.",
  },
];

const FACILITY_PHOTOS = [
  {
    src: "/gallery/resilience-study-hall-aisle.jpg",
    alt: "Numbered wooden study cabins, ergonomic mesh chairs, ceiling fans, and split AC units inside Resilience Reading Room, Kuravankonam",
    caption: "130-cabin quiet floor with split AC, wide aisle spacing, and overhead CCTV.",
  },
  {
    src: "/gallery/resilience-cabin-storage-locker.jpg",
    alt: "Private wooden study cabin showing open two-door lockable overhead locker, book ledge, LED task light, and lumbar-support mesh chair",
    caption: "Lockable two-door overhead storage, 4000K task lighting, and spine-support mesh seating.",
  },
];

const FACILITY_FAQS: FAQItem[] = [
  {
    question: "Why is Resilience Reading Room capped at 130 cabins on an above-ground floor?",
    answer:
      "Every Resilience floor is kept strictly within 50–150 seats (130 wooden cabins at Market Road, Kuravankonam) above ground level so door traffic stays low and aspirants avoid stepping outside repeatedly during deep study blocks.",
  },
  {
    question: "What are the daily AC timings and power backup arrangements?",
    answer:
      "The hall is open 24/7 year-round with silent inverter backup for lights, fans, Wi-Fi, and desk sockets. Split AC runs 13 hours every day from 8:30 AM to 9:30 PM.",
  },
  {
    question: "What ergonomic chair and power amenities come with each cabin?",
    answer:
      "Each wooden cabin pairs a mid-back lumbar-support ergonomic mesh chair (without neck-pushing headrests) and generous rear recline clearance with a recessed 4000K LED bar, personal surge-protected socket, dual-band fiber Wi-Fi, and lockable overhead storage.",
  },
  {
    question: "Are discussion, dining, prayer, and printing areas separated from the silent hall?",
    answer:
      "Yes. The partitioned Discussion Room (with dedicated wall Wi-Fi router and table plugs), Closed-Door Dining Space, quiet Prayer Room, RO water purifier, exhaust-ventilated washrooms, and Konica Minolta bizhub 195 QR print station (from ₹0.85/page) sit outside the silent study hall.",
  },
];

export default function FacilitiesPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Facilities & Specs", path: "/facilities" },
      ]}
      eyebrow="Verified Infrastructure · Kuravankonam 695003"
      title="Built for 12-hour exam focus without distraction"
      directAnswer="Resilience Reading Room is intentionally sized within 50–150 seats (130 cabins) at TC 24/1816-4, Market Road, Kuravankonam so students stay free from large-hall distractions. Amenities include 13-hour daily AC (8:30 AM – 9:30 PM), 24/7 access with inverter backup, individual desk sockets, dual-band fiber Wi-Fi, exhaust-ventilated washrooms, RO water, separated discussion/dining/prayer zones, and ₹0.85/page QR printing."
      faqs={FACILITY_FAQS}
    >
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#efe9de]">
          Inside the Kuravankonam Study Hall
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {FACILITY_PHOTOS.map((photo) => (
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

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#efe9de]">
          Facility Specifications Matrix
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-[#efe9de]/[0.08] bg-[#25221e] text-[#b4ac9f]">
              <tr>
                <th className="px-4 py-3 font-medium w-44">Area</th>
                <th className="px-4 py-3 font-medium">Measured Provision at Resilience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe9de]/[0.08]">
              {FACILITY_SPEC_ROWS.map((row) => (
                <tr key={row.category}>
                  <td className="px-4 py-3.5 font-medium text-[#72be59] align-top">
                    {row.category}
                  </td>
                  <td className="px-4 py-3.5 text-[#b4ac9f] leading-relaxed">
                    {row.spec}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Facility &amp; Cabin FAQs
        </h2>
        <FaqAccordion items={FACILITY_FAQS} />
      </section>
    </GeoPageShell>
  );
}
