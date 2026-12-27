import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Vazhuthacaud, Vellayambalam & Sasthamangalam Reading Room",
  description:
    "24/7 AC study cabins in Kuravankonam (695003) for UPSC, KAS & KPSC aspirants near Vazhuthacaud, Vellayambalam, Sasthamangalam, Kowdiar, Nanthankode & PMG.",
  path: "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
  ogDescription:
    "Commute routes, live BookMyCabin plans from ₹800/mo, and 130 distraction-free 24/7 AC study cabins in Kuravankonam for Vazhuthacaud, Vellayambalam, Sasthamangalam, Kowdiar, Nanthankode & PMG.",
});

const CENTRAL_EAST_ROUTES = [
  {
    area: "Kowdiar",
    distance: "~1–1.5 km · 4–5 min",
    route: "Direct link past Kowdiar Palace Junction to Kuravankonam Junction and Market Road",
    fit: "Immediate neighbourhood access—many UPSC and KAS aspirants staying around Kowdiar walk or take a quick ride to Market Road (~320m from Kuravankonam Junction).",
  },
  {
    area: "Nanthankode & PMG",
    distance: "~2.5–3 km · 6–8 min",
    route: "Via Nanthankode–Devaswom Board Junction–Kowdiar or Plammoodu–Kuravankonam road",
    fit: "Direct connection from central PG hostels and coaching batches into a fixed 130-cabin quiet floor with two-wheeler parking.",
  },
  {
    area: "Vellayambalam",
    distance: "~2.5–3 km · 7–8 min",
    route: "Straight north along Kowdiar Avenue into Kuravankonam",
    fit: "Clean, predictable morning and late-evening commute for full-day civil services and KPSC schedules.",
  },
  {
    area: "Sasthamangalam",
    distance: "~3–3.5 km · 8–10 min",
    route: "Via Pipe Line Road / Vellayambalam–Kowdiar Road into Kuravankonam",
    fit: "Residential corridor offering a calm alternative to busy main-junction halls while staying under 10 minutes from your cabin.",
  },
  {
    area: "Vazhuthacaud",
    distance: "~3.5–4.5 km · 10–12 min",
    route: "Via Vellayambalam–Kowdiar Avenue or Bakery Junction–Nanthankode into Kuravankonam",
    fit: "Ideal for UPSC, KAS, and Secretariat/KPSC aspirants who want a capped 50–150 seat study room away from downtown noise.",
  },
];

const ASPIRANT_BENEFITS = [
  {
    title: "50–150 seat quiet cap (130 cabins) above ground",
    detail:
      "Oversized reading halls bring constant chair scrapes and door movement. Keeping our above-ground floor at 130 wooden cabins minimizes distractions and curbs repeated outside breaks.",
  },
  {
    title: "Lockable Mains storage & ₹0.85/page PDF print",
    detail:
      "Leave standard UPSC/KAS volumes, test-series binders, and newspapers inside your lockable two-door overhead locker, and print current-affairs compilations on our Konica Minolta bizhub 195 from ₹0.85/page (>20 duplex pages).",
  },
  {
    title: "13-hour split AC, 24/7 backup & lumbar seating",
    detail:
      "Split AC runs 8:30 AM – 9:30 PM daily with 24/7 inverter-backed entry. Spine-support ergonomic mesh chairs (without headrests) and generous rear cabin spacing keep 10–14 hour days sustainable.",
  },
  {
    title: "Bookiementor (TES), Bookie AI (BMC) & separate zones",
    detail:
      "Pair physical discipline with Bookiementor (TES) revision pacing and Bookie AI (BMC) live cabin support, plus a partitioned Discussion Room (dedicated Wi-Fi router & plugs), Closed-Door Dining Space, and Prayer Room.",
  },
];

const CENTRAL_EAST_FAQS: FAQItem[] = [
  {
    question:
      "How long does it take to reach Resilience Reading Room from Vazhuthacaud, Vellayambalam, and Sasthamangalam?",
    answer:
      "From Kowdiar it is ~4–5 minutes, from Nanthankode, PMG, and Vellayambalam ~6–8 minutes, from Sasthamangalam ~8–10 minutes, and from Vazhuthacaud ~10–12 minutes by two-wheeler straight up Kowdiar Avenue to TC 24/1816-4, Market Road, Kuravankonam (~320m from Kuravankonam Junction).",
  },
  {
    question:
      "Why do UPSC, KAS, and KPSC aspirants near Kowdiar and PMG choose Resilience over larger halls?",
    answer:
      "Resilience intentionally caps each floor within 50–150 seats (130 cabins here) above ground level so answer-writing and mock-test hours stay genuinely quiet, backed by 24/7 entry, 13-hour split AC (8:30 AM – 9:30 PM), inverter backup, and separate discussion and dining rooms.",
  },
  {
    question:
      "Can I store Mains textbooks overnight and print current-affairs PDFs on-site?",
    answer:
      "Yes. Dedicated cabin plans include a lockable two-door overhead locker for your books and binders, and our on-site Konica Minolta bizhub 195 station lets you QR-print notes over Resilience Wi-Fi via UPI starting at ₹0.85/page for bulk double-sided jobs (>20 pages).",
  },
  {
    question:
      "What are the live monthly fees and how do I reserve a seat from Nanthankode or Sasthamangalam?",
    answer:
      "Plans are synced live on BookMyCabin: 4-Hour Daily Pass ₹800/mo, Monthly Temporary Pass ₹1,200/mo, Super Saver Quarterly ₹4,800 for 3 months (₹1,600/mo effective), and Dedicated Monthly Cabin ₹1,800/mo. Pick an open cabin on BookMyCabin or WhatsApp +91 82812 08267.",
  },
];

export default async function VazhuthacaudVellayambalamCorridorPage() {
  const livePlans = await fetchBookMyCabinLivePlans();

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Vazhuthacaud, Vellayambalam & Sasthamangalam",
          path: "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
        },
      ]}
      eyebrow="Central-East Coaching Corridor · PIN 695003"
      title="Reading room near Vazhuthacaud, Vellayambalam, Sasthamangalam, Kowdiar, Nanthankode & PMG"
      directAnswer="Resilience Reading Room at TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram 695003 serves UPSC, KAS, Civil Services, and KPSC aspirants staying near Vazhuthacaud, Vellayambalam, Sasthamangalam, Kowdiar, Nanthankode, and PMG. Within an easy 4–12 minute ride with on-site two-wheeler parking, our above-ground 130-cabin floor provides 24/7 entry, 13-hour split AC (8:30 AM – 9:30 PM), lockable storage, Bookiementor (TES), and ₹0.85/page QR printing."
      faqs={CENTRAL_EAST_FAQS}
      plans={livePlans.plans}
    >
      {/* Commute Routes */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[#efe9de]">
            Commute routes into Market Road, Kuravankonam (695003)
          </h2>
          <p className="text-xs sm:text-sm text-[#8f877b]">
            Straightforward links across Central-East Thiruvananthapuram with dedicated two-wheeler parking at the hall.
          </p>
        </div>
        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
          {CENTRAL_EAST_ROUTES.map((item) => (
            <div
              key={item.area}
              className="p-4 sm:p-5 grid gap-2 md:grid-cols-12 items-baseline"
            >
              <div className="md:col-span-4 space-y-0.5">
                <p className="text-sm font-semibold text-[#efe9de]">
                  {item.area}
                </p>
                <p className="text-xs font-mono text-[#72be59] tabular-nums">
                  {item.distance}
                </p>
              </div>
              <div className="md:col-span-8 space-y-1">
                <p className="text-xs sm:text-sm text-[#efe9de]/90">
                  {item.route}
                </p>
                <p className="text-xs text-[#b4ac9f] leading-relaxed">
                  {item.fit}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#8f877b]">
          Distances are approximate city-road estimates to {siteConfig.location.fullAddressDisplay} ({siteConfig.location.landmark}, GPS {siteConfig.location.coordinates.latitude}, {siteConfig.location.coordinates.longitude}).
        </p>
      </section>

      {/* Why Civil Services & KPSC Aspirants Pick Kuravankonam */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Built for UPSC, KAS, Civil Services &amp; KPSC study routines
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {ASPIRANT_BENEFITS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-semibold text-[#72be59]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Plans Summary */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-[#efe9de]">
              Live plans &amp; cabin tariffs (BookMyCabin synced)
            </h2>
            <p className="text-xs text-[#8f877b]">
              Check open seats across all {livePlans.bookableSeats} cabins online before visiting—no middlemen or surprise charges.
            </p>
          </div>
          <Link
            href="/plans-and-pricing"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178]"
          >
            <span>Full tariffs &amp; print rates</span>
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

        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#25221e] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#b4ac9f]">
            Looking for a deeper commitment during long UPSC or KAS prep? Ask about our{" "}
            <Link
              href="/student-partnership-programme"
              className="text-[#72be59] hover:text-[#8fd178] underline underline-offset-2"
            >
              Student Partnership Programme
            </Link>{" "}
            (50–70% seat revenue share opportunity).
          </p>
          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#efe9de] hover:text-[#72be59] shrink-0"
          >
            <span>Open seat map</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Related Guides */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/exams/upsc-kas-study-hall-trivandrum"
          className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 hover:border-[#72be59]/45 transition-colors space-y-1.5"
        >
          <span className="text-[11px] font-mono text-[#72be59]">
            Civil services hub
          </span>
          <p className="text-sm font-semibold text-[#efe9de]">
            UPSC &amp; KAS silent study hall guide
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[#72be59] pt-1">
            <span>Read guide</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/guides/public-libraries-vs-paid-reading-rooms-trivandrum"
          className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 hover:border-[#72be59]/45 transition-colors space-y-1.5"
        >
          <span className="text-[11px] font-mono text-[#72be59]">
            Objective comparison
          </span>
          <p className="text-sm font-semibold text-[#efe9de]">
            Public reading halls vs. private 24/7 study cabins
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[#72be59] pt-1">
            <span>Compare options</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>

      {/* Quick Location Strip */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#25221e] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#efe9de]">
            Drop by {siteConfig.brand.name} for a quick floor visit
          </p>
          <p className="text-xs text-[#b4ac9f]">
            {siteConfig.location.fullAddressDisplay} · Call / WhatsApp {siteConfig.location.displayPhone}
          </p>
        </div>
        <a
          href={siteConfig.urls.google.mapsDirectionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#72be59] hover:text-[#8fd178] shrink-0"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>Open Google Maps</span>
        </a>
      </section>

      {/* 4 Concise FAQs */}
      <section>
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Vazhuthacaud, Vellayambalam &amp; Sasthamangalam FAQs
        </h2>
        <FaqAccordion items={CENTRAL_EAST_FAQS} />
      </section>
    </GeoPageShell>
  );
}
