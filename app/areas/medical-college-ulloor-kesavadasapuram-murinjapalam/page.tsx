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
  title: "Medical College, Ulloor & Kesavadasapuram Reading Room",
  description:
    "24/7 AC study cabins in Kuravankonam (695003) for NEET-PG, MBBS & Kerala Univ students near Medical College, Ulloor, Kumarapuram, Murinjapalam & Akkulam.",
  path: "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
  ogDescription:
    "Practical commute routes, live BookMyCabin plans from ₹800/mo, and 24/7 13h-AC wooden study cabins in Kuravankonam for Trivandrum Medical College, Ulloor, Kumarapuram, Murinjapalam, Kesavadasapuram & Akkulam.",
});

const MEDICAL_CORRIDOR_ROUTES = [
  {
    area: "Murinjapalam",
    distance: "~2.5–3 km · 7–10 min",
    route: "Via Murinjapalam–Pattom–Plammoodu–Kuravankonam road",
    fit: "Quick daily two-wheeler or auto link straight to Market Road with dedicated two-wheeler parking on-site.",
  },
  {
    area: "Kesavadasapuram",
    distance: "~2.5–3 km · 7 min",
    route: "Via Kesavadasapuram–Pattom / Marappalam into Kuravankonam",
    fit: "Direct ride past Pattom or Marappalam without crossing crowded central junctions.",
  },
  {
    area: "Trivandrum Medical College & Kumarapuram",
    distance: "~3.5–4 km · 10–12 min",
    route: "Via Kumarapuram–Murinjapalam–Pattom or Ulloor–Kesavadasapuram–Pattom",
    fit: "Built for MBBS students, interns, Nursing learners, and NEET-PG / FMGE aspirants coming straight from hospital shifts into 24/7 cabins.",
  },
  {
    area: "Ulloor",
    distance: "~3.5–4 km · 8–10 min",
    route: "Straight down NH-66 via Kesavadasapuram and Pattom/Marappalam to Market Road",
    fit: "Smooth north-west corridor for Kerala University, medical, and postgraduate students seeking 13-hour daily AC silence.",
  },
  {
    area: "Akkulam & Medical College–Ulloor Outer Belt",
    distance: "~6–7 km · 15–18 min",
    route: "Via Akkulam–Ulloor–Kesavadasapuram–Kuravankonam corridor",
    fit: "Practical for full-day or quarterly dedicated-cabin holders who leave bulky textbooks in their lockable overhead locker instead of carrying heavy bags daily.",
  },
];

const CABIN_SPECS = [
  {
    title: "24/7 entry around clinical shifts",
    detail:
      "Open all 24 hours year-round with silent inverter backup—ideal when hospital postings or late-night QBank marathons run past midnight.",
  },
  {
    title: "13-hour split AC & 130-cabin quiet cap",
    detail:
      "Steady cooling from 8:30 AM – 9:30 PM on an above-ground floor capped strictly within 50–150 seats (130 wooden cabins) to keep noise and walk-outs low.",
  },
  {
    title: "Spine-support seating & brief study naps",
    detail:
      "Ergonomic lumbar mesh chairs (without neck-pushing headrests) and generous rear cabin clearance let you lean back safely between long revision blocks.",
  },
  {
    title: "Dual-band Wi-Fi, desk socket & locker",
    detail:
      "Stream medical video lectures smoothly with personal surge-protected desk power, 4000K anti-glare LED bar, and a lockable two-door overhead cabinet for standard volumes.",
  },
  {
    title: "Bookie AI (BMC), Bookiementor (TES) & ₹0.85/pg print",
    detail:
      "Use Bookie AI (BMC) for live seat assistance, Bookiementor (TES) for daily revision discipline, and print high-yield PDFs on our Konica Minolta bizhub 195 from ₹0.85/page (>20 duplex pages).",
  },
  {
    title: "Separated Discussion, Dining & Prayer Rooms",
    detail:
      "Keep case discussions in the partitioned Discussion Room (dedicated Wi-Fi router & table plugs), eat inside the Closed-Door Dining Space, and use the quiet Prayer Room, RO water, and exhaust-ventilated washrooms.",
  },
];

const MEDICAL_CORRIDOR_FAQS: FAQItem[] = [
  {
    question:
      "How far is Resilience Reading Room from Trivandrum Medical College, Ulloor, and Kumarapuram?",
    answer:
      "Resilience Reading Room at TC 24/1816-4, Market Road, Kuravankonam (PIN 695003, ~320m from Kuravankonam Junction) is roughly 3.5–4 km (10–12 minutes by two-wheeler) from Trivandrum Medical College, Kumarapuram, and Ulloor, and ~2.5–3 km from Kesavadasapuram and Murinjapalam.",
  },
  {
    question:
      "Can NEET-PG, FMGE, MBBS, and Nursing students study late at night or after hospital postings?",
    answer:
      "Yes. All 130 wooden cabins remain open 24/7 with silent inverter backup, CCTV monitoring, and on-site two-wheeler parking. Split AC runs 13 hours daily from 8:30 AM to 9:30 PM.",
  },
  {
    question:
      "Are laptops for video lectures and bulky medical textbooks supported at each desk?",
    answer:
      "Yes. Every cabin includes a personal surge-protected power socket, dual-band fiber Wi-Fi for online classes and QBank mocks, recessed 4000K task lighting, and a lockable two-door overhead locker so you can leave heavy textbooks safely at your desk.",
  },
  {
    question:
      "How do I check open cabins and current monthly fees before commuting from Ulloor or Akkulam?",
    answer:
      "Check real-time availability on our 130-seat BookMyCabin map online (plans start from ₹800/month for the 4-Hour Daily Pass up to ₹1,800/month for a Dedicated Cabin, or ₹4,800 for 3 months on Super Saver), or message +91 82812 08267 on WhatsApp.",
  },
];

export default async function MedicalCollegeUlloorCorridorPage() {
  const livePlans = await fetchBookMyCabinLivePlans();

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Medical College, Ulloor & Kesavadasapuram",
          path: "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
        },
      ]}
      eyebrow="Medical College & North-West Corridor · PIN 695003"
      title="Reading room near Medical College, Ulloor, Kumarapuram, Murinjapalam, Kesavadasapuram & Akkulam"
      directAnswer="Resilience Reading Room at TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram 695003 gives NEET-PG, FMGE, MBBS, Nursing, and Kerala University students near Trivandrum Medical College, Ulloor, Kumarapuram, Murinjapalam, Kesavadasapuram, and Akkulam a quiet 24/7 study floor. Located ~320m from Kuravankonam Junction with on-site two-wheeler parking, it provides 130 private wooden cabins, 13-hour daily AC (8:30 AM – 9:30 PM), dual-band Wi-Fi, and plans from ₹800/month."
      faqs={MEDICAL_CORRIDOR_FAQS}
      plans={livePlans.plans}
    >
      {/* Realistic Commute Routes */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[#efe9de]">
            Practical routes to Market Road, Kuravankonam (695003)
          </h2>
          <p className="text-xs sm:text-sm text-[#8f877b]">
            Direct road links from the Medical College, Ulloor, and Kesavadasapuram residential belt with two-wheeler parking on-site.
          </p>
        </div>
        <div className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]">
          {MEDICAL_CORRIDOR_ROUTES.map((item) => (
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
          Distances and travel times are approximate city-road estimates to {siteConfig.location.fullAddressDisplay} ({siteConfig.location.landmark}, GPS {siteConfig.location.coordinates.latitude}, {siteConfig.location.coordinates.longitude}).
        </p>
      </section>

      {/* Cabin Specs for Medical, Nursing & University Prep */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Cabin specs tailored for NEET-PG, FMGE, MBBS, Nursing &amp; Kerala University study
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CABIN_SPECS.map((spec) => (
            <div
              key={spec.title}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-2"
            >
              <h3 className="text-sm font-semibold text-[#72be59]">
                {spec.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live BookMyCabin Plans Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-[#efe9de]">
              Live membership plans (synced with BookMyCabin)
            </h2>
            <p className="text-xs text-[#8f877b]">
              Transparent monthly and quarterly fees across our {livePlans.bookableSeats} cabins—plus ₹0.85/page bulk duplex QR self-print on Konica Minolta bizhub 195.
            </p>
          </div>
          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59] hover:text-[#8fd178]"
          >
            <span>View live 130-seat map</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18]">
          <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
            <thead className="border-b border-[#efe9de]/[0.08] bg-[#25221e] text-[#b4ac9f]">
              <tr>
                <th className="px-4 py-3 font-medium">Plan</th>
                <th className="px-4 py-3 font-medium">Rate</th>
                <th className="px-4 py-3 font-medium">Billing &amp; Deposit</th>
                <th className="px-4 py-3 font-medium">Included Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe9de]/[0.08]">
              {livePlans.plans.map((plan) => (
                <tr key={plan.id} className="text-[#b4ac9f]">
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-[#efe9de]">
                      {plan.name}
                    </span>
                    {plan.badge && (
                      <span className="block text-[11px] font-mono text-[#8f877b] mt-0.5">
                        {plan.badge}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono font-semibold text-[#72be59] tabular-nums whitespace-nowrap">
                    ₹{plan.price.toLocaleString("en-IN")}
                    <span className="text-xs font-normal text-[#8f877b]">
                      {plan.cycle}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">{plan.billing}</td>
                  <td className="px-4 py-3.5">{plan.highlight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related Guides */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/exams/neet-pg-kpsc-ca-reading-room"
          className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 hover:border-[#72be59]/45 transition-colors space-y-1.5"
        >
          <span className="text-[11px] font-mono text-[#72be59]">
            Exam-focused guide
          </span>
          <p className="text-sm font-semibold text-[#efe9de]">
            NEET-PG, FMGE, KPSC &amp; CA study cabin setup
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[#72be59] pt-1">
            <span>Read guide</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/student-partnership-programme"
          className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 hover:border-[#72be59]/45 transition-colors space-y-1.5"
        >
          <span className="text-[11px] font-mono text-[#72be59]">
            Student initiative
          </span>
          <p className="text-sm font-semibold text-[#efe9de]">
            Student Partnership Programme (50–70% seat revenue share)
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[#72be59] pt-1">
            <span>Explore programme</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>

      {/* Quick Location Strip */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#25221e] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#efe9de]">
            Visit {siteConfig.brand.name} after classes or shifts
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
          Medical College &amp; Ulloor Commute FAQs
        </h2>
        <FaqAccordion items={MEDICAL_CORRIDOR_FAQS} />
      </section>
    </GeoPageShell>
  );
}
