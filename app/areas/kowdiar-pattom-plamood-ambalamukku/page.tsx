import type { Metadata } from "next";
import NextImage from "next/image";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Kowdiar, Pattom & Ambalamukku Reading Room",
  description:
    "4–8 minute commute from Kowdiar, Pattom, Plammoodu & Ambalamukku to Resilience Reading Room, Market Road, Kuravankonam (695003) with 24/7 AC & parking.",
  path: "/areas/kowdiar-pattom-plamood-ambalamukku",
  ogDescription:
    "Commute times (4–8 minutes) to Resilience Reading Room on Market Road, Kuravankonam 695003 with 130 private cabins, 13h AC, and 2-wheeler parking.",
});

const CORRIDOR_ZONES = [
  {
    zone: "Kuravankonam & Kowdiar",
    details:
      "Major civil services coaching corridor, residential PGs, and student hostels within walking distance (~320m from Kuravankonam Junction).",
  },
  {
    zone: "Pattom & Plammoodu",
    details:
      "Medical, UPSC, Kerala PSC, and engineering test-prep hubs just 5 minutes from Market Road.",
  },
  {
    zone: "Ambalamukku, Muttada & Nanthankode",
    details:
      "North-Central Thiruvananthapuram residential neighborhoods connected in 4–8 minutes with dedicated on-site 2-wheeler parking.",
  },
];

const COMMUTE_PHOTOS = [
  {
    src: "/gallery/resilience-exterior-signboard.jpg",
    alt: "Resilience Reading Room exterior signboard along Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram",
    caption: "Market Road entrance ~320m from Kuravankonam Junction with easy access from Kowdiar, Pattom, and Ambalamukku.",
    position: "object-[50%_38%]",
  },
  {
    src: "/gallery/resilience-study-hall-aisle.jpg",
    alt: "Quiet 130-cabin AC reading hall aisle inside Resilience Reading Room, Kuravankonam",
    caption: "Above-ground 130-cabin quiet floor with 13-hour daily split AC and ergonomic lumbar seating.",
    position: "object-center",
  },
];

const CATCHMENT_FAQS: FAQItem[] = [
  {
    question: "How far is Resilience Reading Room from Kowdiar, Pattom, Plammoodu, and Ambalamukku?",
    answer:
      "Located at TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O. (PIN 695003), Resilience is ~320m from Kuravankonam Junction, 4 minutes from Ambalamukku and Muttada, 5 minutes from Pattom and Plammoodu, and 6–8 minutes from Nanthankode, PMG, Kesavadasapuram, Ulloor, and Vellayambalam.",
  },
  {
    question: "Is dedicated two-wheeler parking available for daily commuters?",
    answer:
      "Yes. On-site two-wheeler parking is available off Market Road, Kuravankonam alongside indoor CCTV monitoring for early-morning and late-night visits.",
  },
  {
    question: "What are the opening hours, AC schedule, and backup power details?",
    answer:
      "All 130 wooden study cabins are open 24/7 year-round with silent inverter power backup. Split AC runs 13 hours daily from 8:30 AM to 9:30 PM.",
  },
  {
    question: "How do I check open cabins and monthly plans before commuting?",
    answer:
      "Open the live 130-seat BookMyCabin map online to view real-time availability and plans starting at ₹800/month (4-Hour Daily Pass) up to ₹1,800/month (Dedicated Cabin) or ₹4,800 for 3 months, or WhatsApp +91 82812 08267.",
  },
];

export default function CatchmentCommutePage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Kowdiar–Pattom–Plammoodu Guide",
          path: "/areas/kowdiar-pattom-plamood-ambalamukku",
        },
      ]}
      eyebrow="Thiruvananthapuram Commute Guide"
      title="Serving Kowdiar, Pattom, Plammoodu &amp; Ambalamukku"
      directAnswer="Resilience Reading Room at TC 24/1816-4, Market Road, Kuravankonam (PIN 695003) sits 4 minutes from Ambalamukku and Muttada, 5 minutes from Pattom and Plammoodu, and 6–8 minutes from Nanthankode, PMG, Kesavadasapuram, Ulloor, and Vellayambalam—with 130 private cabins, 13-hour daily AC (8:30 AM – 9:30 PM), two-wheeler parking, and 24/7 entry."
      faqs={CATCHMENT_FAQS}
    >
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-[#efe9de]">
            Estimated Travel Times to Kuravankonam
          </h2>
          <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
            {siteConfig.transitHubs.map((hub) => (
              <div
                key={hub.area}
                className="px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
              >
                <span className="text-[#efe9de]/90">{hub.area}</span>
                <span className="font-mono text-xs text-[#72be59] shrink-0">
                  {hub.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-[#efe9de]">
            Nearby Study &amp; Coaching Corridors
          </h2>
          <div className="space-y-3">
            {CORRIDOR_ZONES.map((item) => (
              <div
                key={item.zone}
                className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-4 space-y-1"
              >
                <h3 className="text-sm font-semibold text-[#72be59]">
                  {item.zone}
                </h3>
                <p className="text-xs text-[#b4ac9f] leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Market Road Location &amp; Study Floor Photos
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {COMMUTE_PHOTOS.map((photo) => (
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
                  className={`object-cover ${photo.position}`}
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
          Kowdiar, Pattom &amp; Ambalamukku Commute FAQs
        </h2>
        <FaqAccordion items={CATCHMENT_FAQS} />
      </section>
    </GeoPageShell>
  );
}
