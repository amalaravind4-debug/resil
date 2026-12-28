import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import GeoPageShell from "@/components/GeoPageShell";
import FaqAccordion from "@/components/FaqAccordion";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { siteConfig, type FAQItem } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const revalidate = 1800;

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Thiruvananthapuram",
  description:
    "Privacy Policy for Resilience Reading Room, Kuravankonam, Thiruvananthapuram: member onboarding data, CCTV retention, QR print deletion, and zero ad cookies.",
  path: "/privacy-policy",
  ogDescription:
    "How Resilience Reading Room in Kuravankonam, Thiruvananthapuram handles member onboarding data, CCTV footage, QR self-print files, payments, and website logs.",
});

const EFFECTIVE_DATE = "December 28, 2026";

const SUMMARY_PILLARS = [
  {
    label: "Onboarding data",
    value: "Name, phone, photo ID & exam",
    detail:
      "Collected via BookMyCabin or in-person onboarding solely for seat allocation, access security, and membership communication.",
  },
  {
    label: "QR print files",
    value: "Auto-deleted after printing",
    detail:
      "PDFs and images uploaded to our Konica Minolta bizhub 195 QR Print Station are automatically cleared shortly after printing or at end of day.",
  },
  {
    label: "CCTV scope & cycle",
    value: "Common areas · 15–30 day rolling",
    detail:
      "Covers entrances, corridors, dining, and discussion rooms only—never washrooms—and auto-overwrites every 15–30 days.",
  },
  {
    label: "Website & marketing",
    value: "Zero ad cookies · zero data sales",
    detail:
      "We never sell or share member contacts with marketers, and resiliencereadingroom.in runs without third-party ad trackers.",
  },
];

const POLICY_SECTIONS = [
  {
    number: "01",
    heading: "Information We Collect During Onboarding & Seat Booking",
    paragraphs: [
      "When you reserve a cabin through BookMyCabin or enroll in person at Resilience Reading Room (TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003), we collect only the basic details needed to operate a safe, quiet 130-cabin study hall: your full name, phone/WhatsApp number, government-issued or student photo ID, and your target exam or course.",
      "We use this information exclusively for seat assignment, member verification, 24/7 hall security, renewal reminders, and operational announcements (such as AC or facility maintenance notices).",
    ],
  },
  {
    number: "02",
    heading: "On-Site QR Print Station (Konica Minolta bizhub 195) Files",
    paragraphs: [
      "Members who use our self-service QR Print Station over the branch network upload PDFs or study images strictly to print their notes. Uploaded print files are automatically deleted shortly after printing completes or cleared at the end of the day.",
      "Resilience Reading Room does not archive, inspect, redistribute, or reuse student notes, question papers, or personal documents submitted for printing.",
    ],
  },
  {
    number: "03",
    heading: "24/7 CCTV Coverage & Footage Retention",
    paragraphs: [
      "To maintain a secure round-the-clock study space for all aspirants, CCTV cameras monitor shared areas only—specifically entrances, corridors, dining space, and discussion areas. Cameras are never installed inside washrooms.",
      "Recorded footage is automatically overwritten on a rolling 15–30 day cycle. Recordings are reviewed only by authorized management when addressing a safety or property incident, or when required by applicable law enforcement procedures.",
    ],
  },
  {
    number: "04",
    heading: "Payments, Third-Party Platforms & Student Partnership Programme",
    paragraphs: [
      "Resilience Reading Room never sells, rents, or trades member names, phone numbers, or exam details to third-party marketers, advertisers, or external coaching institutes.",
      "Seat bookings, caution deposits, and UPI or online fee payments are processed through BookMyCabin and authorized payment gateways under their own security and privacy terms. Resilience does not collect or store your card numbers, bank passwords, or UPI PINs.",
      "Integrated AI tools—Bookie AI (BMC) and Bookiementor (TES)—operate on their own separate platforms governed by their respective privacy policies whenever you choose to use them.",
      "Inquiries regarding the Student Partnership Programme (our 50–70% seat revenue share opportunity) are handled strictly directly via phone (+91 82812 08267), WhatsApp, or in-person visits at our Kuravankonam branch.",
    ],
  },
  {
    number: "05",
    heading: "Website Cookies, Hosting Logs & Live Public Feeds",
    paragraphs: [
      "This website (https://resiliencereadingroom.in) does not place third-party advertising cookies, behavioral retargeting pixels, or cross-site ad trackers on your browser.",
      "We use cookieless Vercel Web Analytics to count aggregate pageviews and understand basic site traffic without storing cookies or personally identifying visitors. Standard server access logs (such as IP address, requested path, browser user agent, and timestamp) are also automatically processed by our hosting provider (Vercel) to maintain site uptime, speed, and abuse protection. Our server routes fetch public seat availability from BookMyCabin and public Google review counts without profiling individual visitors.",
    ],
  },
  {
    number: "06",
    heading: "Your Choices, Record Corrections & Policy Updates",
    paragraphs: [
      "You may request to review, correct, or remove your onboarding details after your membership concludes (subject to standard accounting or statutory recordkeeping obligations) by emailing resiliencereadingroom@gmail.com or messaging +91 82812 08267.",
      "If our operational practices change—for instance, when adding a new member utility—we will update this page with a revised effective date.",
    ],
  },
];

const PRIVACY_FAQS: FAQItem[] = [
  {
    question: "Does Resilience Reading Room share my phone number with coaching institutes or marketers?",
    answer:
      "No. Resilience Reading Room never sells, rents, or shares student names, phone numbers, or exam details with third-party marketers, advertisers, or coaching institutes.",
  },
  {
    question: "What happens to the PDFs I upload at the QR self-print station?",
    answer:
      "Files uploaded for printing on the Konica Minolta bizhub 195 QR Print Station are automatically deleted shortly after printing or cleared at the end of the day.",
  },
  {
    question: "How long is CCTV footage retained at Resilience Reading Room?",
    answer:
      "CCTV covers entrances, corridors, dining, and discussion areas only (never washrooms) and is automatically overwritten on a rolling 15–30 day cycle.",
  },
];

export default async function PrivacyPolicyPage() {
  const livePlans = await fetchBookMyCabinLivePlans();

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy-policy" },
      ]}
      eyebrow={`Privacy Policy · Effective ${EFFECTIVE_DATE}`}
      title="Privacy Policy"
      directAnswer="Resilience Reading Room (TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003) collects only essential onboarding details—name, phone/WhatsApp, photo ID, and exam or course—to manage seat bookings and 24/7 hall security. We never sell student data, use zero ad trackers on resiliencereadingroom.in, auto-delete QR print files after printing, and overwrite common-area CCTV on a 15–30 day cycle."
      faqs={PRIVACY_FAQS}
      plans={livePlans.plans}
    >
      {/* At-a-Glance Privacy Summary */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#72be59]">
          <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
          <span>Plain-language summary · Last updated {EFFECTIVE_DATE}</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {SUMMARY_PILLARS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 space-y-1.5"
            >
              <p className="text-[11px] font-mono text-[#8f877b]">{item.label}</p>
              <h2 className="text-sm font-semibold text-[#72be59]">{item.value}</h2>
              <p className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed pt-1">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Policy Sections */}
      <section className="space-y-5">
        {POLICY_SECTIONS.map((section) => (
          <article
            key={section.number}
            className="rounded-xl border border-[#efe9de]/[0.08] bg-[#1c1a18] p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-baseline gap-3">
              <span className="text-xs font-mono text-[#72be59] shrink-0">
                {section.number}
              </span>
              <h2 className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[#efe9de]">
                {section.heading}
              </h2>
            </div>
            <div className="space-y-3 pl-0 sm:pl-7">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-xs sm:text-sm text-[#b4ac9f] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Contact & Data Requests (Master NAP) */}
      <section className="rounded-xl border border-[#efe9de]/[0.08] bg-[#25221e] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#72be59]">
            Privacy questions &amp; data requests
          </p>
          <p className="text-base font-semibold text-[#efe9de]">
            {siteConfig.brand.name}
          </p>
          <p className="text-xs sm:text-sm text-[#b4ac9f]">
            {siteConfig.location.fullAddressDisplay} ({siteConfig.location.landmark})
          </p>
          <p className="text-[11px] font-mono text-[#8f877b]">
            GPS: {siteConfig.location.coordinates.latitude},{" "}
            {siteConfig.location.coordinates.longitude}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`mailto:${siteConfig.location.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#efe9de] px-4 py-2.5 text-xs font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{siteConfig.location.email}</span>
          </a>
          <a
            href={`tel:${siteConfig.location.phone}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#efe9de]/[0.12] bg-[#1c1a18] px-3.5 py-2.5 text-xs font-medium text-[#efe9de] hover:border-[#efe9de]/25 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#72be59]" />
            <span>{siteConfig.location.displayPhone}</span>
          </a>
          <a
            href={siteConfig.urls.whatsapp.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#72be59]/35 bg-[#72be59]/10 px-3.5 py-2.5 text-xs font-medium text-[#8fd178] hover:bg-[#72be59]/15 transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#72be59]" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/student-partnership-programme"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#efe9de]/[0.12] bg-[#1c1a18] px-3.5 py-2.5 text-xs font-medium text-[#b4ac9f] hover:text-[#efe9de] transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-[#72be59]" />
            <span>Partnership Programme</span>
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section>
        <h2 className="text-xl font-semibold text-[#efe9de]">
          Privacy Policy FAQs
        </h2>
        <FaqAccordion items={PRIVACY_FAQS} />
      </section>
    </GeoPageShell>
  );
}
