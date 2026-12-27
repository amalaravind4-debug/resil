import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Student Partnership Programme — Seat Revenue Share",
  description:
    "Student Partnership Programme at Resilience Reading Room, Kuravankonam, Thiruvananthapuram: partner in your seat with a 50–70% revenue share & 24/7 AC cabins.",
  path: "/student-partnership-programme",
  ogDescription:
    "Students are treated as partners in their seat with a 50–70% seat revenue share opportunity at Resilience Reading Room, Kuravankonam, Thiruvananthapuram.",
});

const PARTNERSHIP_WHATSAPP_URL =
  "https://wa.me/918281208267?text=Hi%20Resilience%20Reading%20Room%2C%20I%20would%20like%20to%20know%20more%20about%20the%20Student%20Partnership%20Programme";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Call or visit Market Road, Kuravankonam",
    detail:
      "Reach the Resilience team directly on +91 82812 08267 or drop by TC 24/1816-4, Market Road, Kuravankonam (~320m from Kuravankonam Junction) to inspect the 130-cabin floor in person.",
  },
  {
    step: "02",
    title: "Walk through seat partnership & 50–70% revenue share",
    detail:
      "We explain the programme in plain language before you decide—covering seat availability, partner responsibilities, and how the 50–70% seat revenue share opportunity works on your cabin.",
  },
  {
    step: "03",
    title: "Study inside a full-spec 24/7 cabin",
    detail:
      "Study on the same calm, above-ground floor capped at 130 wooden cabins with 13-hour daily split AC (8:30 AM – 9:30 PM), silent inverter backup, Bookie AI (BMC), Bookiementor (TES), and ₹0.85/page QR self-printing.",
  },
];

const CABIN_FOUNDATIONS = [
  {
    label: "Calm seat cap",
    value: "130 wooden cabins (50–150 seat standard)",
    detail:
      "Every Resilience floor is kept deliberately within 50–150 seats above ground level to limit hall foot traffic and repeated walk-outs.",
  },
  {
    label: "Hours & climate",
    value: "24/7 access · 13-hour split AC (8:30 AM – 9:30 PM)",
    detail:
      "Open around the clock all year with silent inverter backup so late-night and early-morning routines stay uninterrupted.",
  },
  {
    label: "Desk ergonomics",
    value: "Spine-support mesh chair + recline clearance",
    detail:
      "Mid-back lumbar support (without forward-pushing headrests) and space behind your desk to lean back comfortably for brief study naps.",
  },
  {
    label: "Power, Wi-Fi & locker",
    value: "Dual-band fiber Wi-Fi · lockable two-door storage",
    detail:
      "Individual surge-protected socket, 4000K anti-glare LED task light, acoustic side panels, and overhead cabinet for textbooks and notes.",
  },
  {
    label: "AI & on-site printing",
    value: "Bookie AI (BMC) · Bookiementor (TES) · ₹0.85/pg print",
    detail:
      "Integrated live seat assistance and daily exam goal support alongside our Konica Minolta bizhub 195 QR self-print station.",
  },
  {
    label: "Separate break zones",
    value: "Discussion, Closed-Door Dining & Prayer Rooms",
    detail:
      "Partitioned Discussion Room with dedicated Wi-Fi router and table plugs, separate dining space, prayer room, RO water, exhaust-ventilated washrooms, and 2-wheeler parking.",
  },
];

const PARTNERSHIP_FAQS: FAQItem[] = [
  {
    question: "What is the Student Partnership Programme at Resilience Reading Room?",
    answer:
      "It is our student-first model at Resilience Reading Room, Market Road, Kuravankonam where students are treated as partners in their seat rather than simply renting a desk, with an opportunity for a 50–70% share of seat revenue.",
  },
  {
    question: "How do I find out exact terms and eligibility for the 50–70% seat revenue share?",
    answer:
      "Onboarding is handled directly so every detail stays clear and transparent. Call +91 82812 08267 or message us on WhatsApp to speak with the Resilience team and schedule a quick walkthrough at TC 24/1816-4, Market Road, Kuravankonam.",
  },
  {
    question: "Do student partners get full 24/7 access, 13-hour AC, and all cabin amenities?",
    answer:
      "Yes. You study in the same 130-cabin quiet floor with 24/7 access, silent inverter backup, 13-hour split AC (8:30 AM – 9:30 PM), lockable overhead storage, dual-band fiber Wi-Fi, Bookie AI (BMC), Bookiementor (TES), ₹0.85/page Konica Minolta bizhub 195 self-printing, and separate discussion, dining, and prayer rooms.",
  },
  {
    question: "Can I still choose a regular monthly or quarterly cabin without joining the partnership programme?",
    answer:
      "Yes. Regular BookMyCabin plans remain available anytime—including the 4-Hour Daily Pass (₹800/mo), Monthly Temporary Pass (₹1,200/mo), Monthly Dedicated Cabin (₹1,800/mo), and Super Saver Quarterly plan (₹4,800 for 3 months).",
  },
];

export default async function StudentPartnershipProgrammePage() {
  const livePlans = await fetchBookMyCabinLivePlans();

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Student Partnership Programme",
          path: "/student-partnership-programme",
        },
      ]}
      eyebrow="Student-First Model · Market Road, Kuravankonam 695003"
      title="Student Partnership Programme"
      directAnswer="At Resilience Reading Room (TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003), students are treated as partners in their seat rather than short-term renters. Through our Student Partnership Programme, members have an opportunity for a 50–70% seat revenue share alongside 130 private 24/7 wooden cabins, 13-hour daily AC (8:30 AM – 9:30 PM), Bookie AI (BMC), and Bookiementor (TES)."
      faqs={PARTNERSHIP_FAQS}
      plans={livePlans.plans}
    >
      {/* Programme Overview + Direct Call / WhatsApp CTAs */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-6 sm:p-7 space-y-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block rounded-md border border-[#72be59]/30 bg-[#72be59]/10 px-2.5 py-1 text-[11px] font-mono text-[#8fd178]">
              50–70% seat revenue share opportunity
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#efe9de]">
              More than renting a desk — partner in your seat
            </h2>
            <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
              Long exam cycles like UPSC, KAS, NEET-PG, KPSC, and CA take months of steady commitment. Our Student Partnership Programme is designed around that reality: instead of treating aspirants purely as tenants, Resilience invites serious students into a direct partnership on their cabin with a 50–70% seat revenue share opportunity.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${siteConfig.location.phone}`}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#efe9de] px-5 text-xs sm:text-sm font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#161513]" strokeWidth={1.75} />
                <span>Call Now · {siteConfig.location.displayPhone}</span>
              </a>
              <a
                href={PARTNERSHIP_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#72be59]/35 bg-[#72be59]/10 px-4 text-xs sm:text-sm font-medium text-[#8fd178] hover:bg-[#72be59]/15 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#72be59]" strokeWidth={1.75} />
                <span>WhatsApp About Partnership</span>
              </a>
            </div>
          </div>

          <dl className="lg:col-span-5 rounded-xl border border-[#efe9de]/[0.08] bg-[#25221e] p-5 divide-y divide-[#efe9de]/[0.08] text-xs sm:text-sm">
            <div className="pb-3 flex items-baseline justify-between gap-4">
              <dt className="text-[#8f877b]">Seat role</dt>
              <dd className="text-[#efe9de] font-medium text-right">
                Partner on your cabin
              </dd>
            </div>
            <div className="py-3 flex items-baseline justify-between gap-4">
              <dt className="text-[#8f877b]">Revenue share</dt>
              <dd className="text-[#72be59] font-mono font-medium text-right">
                50–70% seat revenue
              </dd>
            </div>
            <div className="py-3 flex items-baseline justify-between gap-4">
              <dt className="text-[#8f877b]">Study floor</dt>
              <dd className="text-[#efe9de] font-medium text-right">
                130 private cabins · 24/7
              </dd>
            </div>
            <div className="pt-3 flex items-baseline justify-between gap-4">
              <dt className="text-[#8f877b]">Onboarding</dt>
              <dd className="text-[#efe9de] font-medium text-right">
                Direct call or in-person visit
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          How the Student Partnership Programme works
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-2.5"
            >
              <span className="text-xs font-mono text-[#72be59]">
                Step {item.step}
              </span>
              <h3 className="text-base font-semibold text-[#efe9de]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What Comes With Every Cabin */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[#efe9de]">
            Verified cabin standards included for every student partner
          </h2>
          <p className="text-xs sm:text-sm text-[#8f877b]">
            The programme runs inside our full-spec Kuravankonam study hall—no trimmed hours or separate seating tier.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CABIN_FOUNDATIONS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-1.5"
            >
              <p className="text-[11px] font-mono text-[#8f877b]">
                {item.label}
              </p>
              <h3 className="text-sm font-semibold text-[#72be59]">
                {item.value}
              </h3>
              <p className="text-xs text-[#b4ac9f] leading-relaxed pt-1">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Standard BookMyCabin Plans Reference */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-[#efe9de]">
              Standard BookMyCabin plans for comparison
            </h2>
            <p className="text-xs text-[#8f877b]">
              Synced live from BookMyCabin ({livePlans.bookableSeats} cabins total). You can book a regular pass online anytime or call us to discuss partnership.
            </p>
          </div>
          <Link
            href="/plans-and-pricing"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178]"
          >
            <span>Full tariff &amp; print rates</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {livePlans.plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-4 flex items-center justify-between gap-4"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#efe9de]">
                  {plan.name}
                </p>
                <p className="text-xs text-[#8f877b]">{plan.billing}</p>
                <p className="text-xs text-[#b4ac9f]">{plan.highlight}</p>
              </div>
              <p className="font-mono text-lg font-semibold text-[#72be59] shrink-0 tabular-nums">
                ₹{plan.price.toLocaleString("en-IN")}
                <span className="text-xs text-[#8f877b] font-normal">
                  {plan.cycle}
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified NAP & Visit / Call Strip */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#25221e] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#72be59]">
            Speak directly with the Resilience team
          </p>
          <p className="text-base font-semibold text-[#efe9de]">
            {siteConfig.brand.name}
          </p>
          <p className="text-xs sm:text-sm text-[#b4ac9f]">
            {siteConfig.location.fullAddressDisplay} ({siteConfig.location.landmark})
          </p>
          <p className="text-[11px] font-mono text-[#8f877b]">
            GPS: {siteConfig.location.coordinates.latitude},{" "}
            {siteConfig.location.coordinates.longitude} ·{" "}
            {siteConfig.location.email}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`tel:${siteConfig.location.phone}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#efe9de] px-4 py-2.5 text-xs font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call {siteConfig.location.displayPhone}</span>
          </a>
          <a
            href={siteConfig.urls.google.mapsDirectionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#efe9de]/[0.12] bg-[#1c1a18] px-3.5 py-2.5 text-xs font-medium text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-[#72be59]" />
            <span>Directions</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* 4 Concise FAQs */}
      <section>
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Student Partnership Programme FAQs
        </h2>
        <FaqAccordion items={PARTNERSHIP_FAQS} />
      </section>
    </GeoPageShell>
  );
}
