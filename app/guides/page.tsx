import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Thiruvananthapuram Study Space Guides & FAQs",
  description:
    "Thiruvananthapuram study-room guides: ergonomic seating, 130-cabin cap, Student Partnership Programme, local routes, and Malayalam & English FAQs.",
  path: "/guides",
  ogDescription:
    "How to pick an ergonomic study chair, ideal cabin recline spacing, Thiruvananthapuram commute routes, Student Partnership Programme, and bilingual Malayalam & English FAQs.",
  ogImage: {
    url: "/gallery/resilience-cabin-storage-locker.jpg",
    width: 1200,
    height: 900,
    alt: "Lockable dual-shelf wooden study locker inside Resilience Reading Room, Kuravankonam",
  },
});

const DESIGN_PRINCIPLES = [
  {
    question: "Which chair is best for 10+ hour study sessions?",
    answer:
      "Choose an ergonomic mesh chair engineered around lumbar back and spine support rather than a headrest. Headrests encourage slouching at a desk, whereas breathable back support keeps posture neutral for hours while generous rear cabin clearance still lets you lean back smoothly for a brief nap.",
  },
  {
    question: "How much cabin spacing do you need?",
    answer:
      "Each cabin should leave comfortable space behind the desk chair so you can push back cleanly, stretch, or lean back to rest without bumping rear partitions—a spacious layout built into every cabin at Resilience Reading Room.",
  },
  {
    question: "Why above ground floor & only 50–150 seats?",
    answer:
      "Ground-floor halls increase the tendency for aspirants to step outside repeatedly, breaking study flow. Combined with capping branches strictly within 50–150 seats (130 cabins here), an above-ground layout preserves quiet, distraction-free concentration.",
  },
];

const GUIDE_CARDS = [
  {
    href: "/student-partnership-programme",
    tag: "Student Initiative",
    title: "Student Partnership Programme (50–70% Seat Revenue Share)",
    summary:
      "Learn how students at Resilience Reading Room are treated as partners in their seat with a 50–70% seat revenue share opportunity alongside 24/7 private AC cabins.",
  },
  {
    href: "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
    tag: "Medical Corridor",
    title: "Medical College, Ulloor, Kumarapuram, Murinjapalam, Kesavadasapuram & Akkulam",
    summary:
      "Practical routes, live BookMyCabin plans, and 24/7 cabin specs for NEET-PG, FMGE, MBBS, Nursing, and Kerala University students heading to Kuravankonam.",
  },
  {
    href: "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
    tag: "Civil Services Corridor",
    title: "Vazhuthacaud, Vellayambalam, Sasthamangalam, Kowdiar, Nanthankode & PMG",
    summary:
      "Commute routes and live cabin summary for UPSC, KAS, Civil Services, and KPSC aspirants traveling to Market Road, Kuravankonam 695003.",
  },
  {
    href: "/best-reading-room-thiruvananthapuram",
    tag: "Buyer's Guide",
    title: "How to Choose a Quiet Reading Room in Trivandrum & Kerala",
    summary:
      "7-point benchmark covering seat density caps, 13h AC, spine-support seating, live online booking, masked comparisons, and verified reviews.",
  },
  {
    href: "/areas/peroorkada-marappalam-palayam-thampanoor",
    tag: "City-Wide Routes",
    title: "Peroorkada, Parambikonam, Marappalam, Murinjapalam, Palayam, Statue & Thampanoor",
    summary:
      "Approximate road distances and direct corridors to Market Road, Kuravankonam 695003 from across North and Central Thiruvananthapuram.",
  },
  {
    href: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
    tag: "Comparison Guide",
    title: "Public Reading Halls vs. Paid Private Study Cabins",
    summary:
      "Compare laptop rules in AC rooms, outside book entry, charging ports, fixed lockers, 24/7 access, and monthly fees.",
  },
  {
    href: "/kuravankonam-study-cabins",
    tag: "Local Route",
    title: "Study Cabins on Market Road, Kuravankonam",
    summary:
      "Walking distances from Kuravankonam Junction (~320m), residential hostels, and nearby exam coaching corridors.",
  },
  {
    href: "/areas/kowdiar-pattom-plamood-ambalamukku",
    tag: "Commute Map",
    title: "Kowdiar, Pattom, Plammoodu & Ambalamukku Study Access",
    summary:
      "Estimated travel times across North/Central Thiruvananthapuram neighborhoods with 2-wheeler parking.",
  },
  {
    href: "/plans-and-pricing",
    tag: "Live Tariffs",
    title: "BookMyCabin Plans, Deposits & Self-Print Pricing",
    summary:
      "Live-synced ₹800–₹1,800/mo tariffs alongside Konica Minolta bizhub 195 QR print rates from ₹0.85/page.",
  },
  {
    href: "/exams/upsc-kas-study-hall-trivandrum",
    tag: "Exam Hub",
    title: "UPSC & KAS Silent Study Hall in Trivandrum",
    summary:
      "50–150 seat zero-distraction study cabins, lockable Mains storage, Bookiementor (TES), and ₹0.85/page notes printing.",
  },
  {
    href: "/exams/neet-pg-kpsc-ca-reading-room",
    tag: "Exam & Work Hub",
    title: "NEET-PG, KPSC, CA & Remote Work Cabins",
    summary:
      "24/7 quiet AC cabins with high-speed dual-band Wi-Fi, personal desk sockets, and flexible passes from ₹800/mo.",
  },
];

const BILINGUAL_MALAYALAM_FAQS: FAQItem[] = [
  {
    question:
      "തിരുവനന്തപുരം റീഡിംഗ് റൂം എവിടെയാണ് സ്ഥിതി ചെയ്യുന്നത്? (Where is Resilience Reading Room located?)",
    answer:
      "Resilience Reading Room തിരുവനന്തപുരം കുറവൻകോണം മാർക്കറ്റ് റോഡിൽ (TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003 — കുറവൻകോണം ജംഗ്ഷനിൽ നിന്ന് ഏകദേശം 320 മീറ്റർ ദൂരം) ആണ് പ്രവർത്തിക്കുന്നത്. കവടിയാർ, പട്ടം, പ്ലാമൂട്, അമ്പലമുക്ക്, മെഡിക്കൽ കോളേജ്, ഉള്ളൂർ, വഴുതക്കാട്, വെള്ളയമ്പലം, ശാസ്തമംഗലം എന്നിവിടങ്ങളിൽ നിന്ന് എളുപ്പത്തിൽ എത്താം.",
  },
  {
    question:
      "കുറവൻകോണം സ്റ്റഡി ഹാൾ 24/7 തുറന്നിരിക്കുമോ? AC സമയം എത്രയാണ്? (24/7 access & AC timings)",
    answer:
      "അതെ. 130 പ്രൈവറ്റ് വുഡൻ ക്യാബിനുകളുള്ള കുറവൻകോണം സ്റ്റഡി ഹാൾ വർഷം മുഴുവൻ 24/7 തുറന്നിരിക്കുന്നു (സൈലന്റ് ഇൻവെർട്ടർ ബാക്കപ്പ് ഉൾപ്പെടെ). ദിവസവും രാവിലെ 8:30 മുതൽ രാത്രി 9:30 വരെ (13 മണിക്കൂർ) സ്പ്ലിറ്റ് AC പ്രവർത്തിക്കുന്നു.",
  },
  {
    question:
      "കുറവൻകോണം റെസിലിയൻസ് റീഡിംഗ് റൂമിലെ ഫീസും പ്ലാനുകളും എന്താണ്? (Monthly fees & passes)",
    answer:
      "BookMyCabin-മായി ലൈവ് ആയി സിങ്ക് ചെയ്തിരിക്കുന്ന നിരക്കുകൾ: 4-Hour Daily Pass ₹800/മാസം (₹250 ഡെപ്പോസിറ്റ്), Monthly Temporary Pass ₹1,200/മാസം (ഡെപ്പോസിറ്റ് ഇല്ല, ₹250 അഡ്മിഷൻ ഫീസ്), Dedicated Monthly Cabin ₹1,800/മാസം (₹500 ഡെപ്പോസിറ്റ്), Super Saver Quarterly ₹4,800 (3 മാസത്തേക്ക് / മാസം ₹1,600, ₹500 ഡെപ്പോസിറ്റ്). കൂടാതെ Konica Minolta bizhub 195-ൽ ₹0.85/പേജ് മുതൽ സെൽഫ് പ്രിന്റിംഗും ലഭ്യമാണ്.",
  },
  {
    question:
      "ലൈവ് സീറ്റ് ബുക്കിംഗ് എങ്ങനെ ചെയ്യാം? ഏതൊക്കെ സൗകര്യങ്ങളുണ്ട്? (Live seat booking & cabin facilities)",
    answer:
      "BookMyCabin (bookmycabin.in/rooms/resilience-reading-room-kuravankonam) വഴി 130 ക്യാബിനുകളുടെ ലൈവ് മാപ്പ് പരിശോധിച്ച് ഒഴിവുള്ള സീറ്റ് നേരിട്ട് ബുക്ക് ചെയ്യാം അല്ലെങ്കിൽ +91 82812 08267 എന്ന നമ്പറിൽ WhatsApp ചെയ്യാം. ഓരോ ക്യാബിനിലും ലോക്കബിൾ സ്റ്റോറേജ്, പവർ സോക്കറ്റ്, ഡ്യുവൽ-ബാൻഡ് Wi-Fi, വേർതിരിച്ച ഡിസ്കഷൻ റൂം, ഡൈനിംഗ് സ്പേസ്, പ്രെയർ റൂം, ടു-വീലർ പാർക്കിംഗ്, Bookie AI (BMC), Bookiementor (TES) എന്നിവയുണ്ട്.",
  },
];

export default function GuidesIndexPage() {
  const englishFaqs = siteConfig.faqs.filter(
    (faq) => !/[\u0D00-\u0D7F]/.test(faq.question)
  );
  const allSchemaFaqs = [...englishFaqs, ...BILINGUAL_MALAYALAM_FAQS];

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Study Guides", path: "/guides" },
      ]}
      eyebrow="Thiruvananthapuram Resource Hub"
      title="Local study space guides &amp; FAQs"
      directAnswer="Explore objective Thiruvananthapuram study-space comparisons, our Student Partnership Programme, corridor routes from Medical College, Ulloor, Vazhuthacaud, and Sasthamangalam to Market Road, Kuravankonam (695003), why Resilience caps seating strictly within 50–150 seats (130 cabins), and bilingual Malayalam & English FAQs."
      faqs={allSchemaFaqs}
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {GUIDE_CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 flex flex-col justify-between gap-4 hover:border-[#72be59]/45 transition-colors"
          >
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-[#72be59]">
                {card.tag}
              </span>
              <h2 className="text-base font-semibold text-[#efe9de] group-hover:text-white">
                {card.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed">
                {card.summary}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#72be59]">
              <span>Read guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Ergonomic Chair, Cabin Spacing &amp; Focus Standards
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {DESIGN_PRINCIPLES.map((item) => (
            <div
              key={item.question}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-2"
            >
              <h3 className="text-sm font-semibold text-[#72be59]">
                {item.question}
              </h3>
              <p className="text-xs text-[#b4ac9f] leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bilingual Malayalam + English FAQ Section */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 sm:p-6">
        <div className="space-y-1">
          <span className="text-[11px] font-mono text-[#72be59]">
            മലയാളം &amp; English · Thiruvananthapuram Quick Answers
          </span>
          <h2 className="text-xl font-semibold text-[#efe9de]">
            മലയാളം &amp; English Study Space FAQs
          </h2>
          <p className="text-xs sm:text-sm text-[#b4ac9f]">
            തിരുവനന്തപുരം റീഡിംഗ് റൂം, കുറവൻകോണം സ്റ്റഡി ഹാൾ — 24/7 സമയം, 13-മണിക്കൂർ AC, ഫീസ്, ലൈവ് സീറ്റ് ബുക്കിംഗ് എന്നിവയെക്കുറിച്ചുള്ള പ്രധാന വിവരങ്ങൾ.
          </p>
        </div>
        <FaqAccordion items={BILINGUAL_MALAYALAM_FAQS} />
      </section>

      <section>
        <h2 className="text-xl font-semibold text-[#efe9de]">
          All Study Space FAQs (English)
        </h2>
        <FaqAccordion items={englishFaqs} />
      </section>
    </GeoPageShell>
  );
}
