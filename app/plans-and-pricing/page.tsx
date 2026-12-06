import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import LivePricingSection from "@/components/LivePricingSection";
import FaqAccordion from "@/components/FaqAccordion";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";
import { siteConfig } from "@/lib/site-config";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Plans & Live Pricing | Resilience Reading Room Kuravankonam",
  description:
    "Live BookMyCabin-synced fees at Resilience Reading Room, Kuravankonam: 4-Hour Daily Pass ₹800/mo, Monthly Temporary Pass ₹1,200/mo, Dedicated Monthly Seat ₹1,800/mo, Super Saver ₹4,800/3 mo.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/plans-and-pricing`,
  },
  openGraph: {
    title: "Plans & Live Pricing | Resilience Reading Room Kuravankonam",
    description:
      "Synced BookMyCabin tariffs from ₹800/mo plus self-service QR printing from ₹0.85/page in Kuravankonam, Kowdiar 695003.",
    url: `${siteConfig.urls.siteUrl}/plans-and-pricing`,
  },
};

export default async function PlansAndPricingPage() {
  const livePlansData = await fetchBookMyCabinLivePlans();
  const planFaqs = siteConfig.faqs.filter((f) =>
    /130 cabins|opening|plans and prices|waitlist|printing/i.test(f.question)
  );

  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Plans & Pricing", path: "/plans-and-pricing" },
      ]}
      eyebrow="BookMyCabin Live Tariffs · PIN 695003"
      title="Membership plans, shifts & self-print rates"
      directAnswer="Resilience Reading Room in Kuravankonam, Kowdiar offers four membership options synced automatically with BookMyCabin: a 4-Hour Daily Pass at ₹800/month (₹250 deposit), a full-day Monthly Temporary Pass at ₹1,200/month (₹250 deposit), a dedicated private Monthly Seat at ₹1,800/month (₹500 deposit), and the Super Saver quarterly cabin plan at ₹4,800 for 3 months (₹1,600/month)."
      plans={livePlansData.plans}
      faqs={planFaqs}
    >
      <LivePricingSection initialData={livePlansData} embedded={true} />

      <section className="rounded-xl border border-white/[0.08] bg-[#111318] p-6 space-y-4">
        <h2 className="text-xl font-semibold text-white/95">
          QR Self-Print Station Rates (Konica Minolta bizhub 195)
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-2xl">
          Every member can print study notes and PDFs directly over Resilience 5G Wi-Fi with automatic UPI checkout — most affordable in the Kuravankonam region starting at ₹0.85 per page for bulk double-sided jobs (&gt;20 pages).
        </p>
        <div className="overflow-x-auto rounded-lg border border-white/[0.08]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.02] text-white/70 border-b border-white/[0.08]">
              <tr>
                <th className="px-4 py-2.5 font-medium">Print Format</th>
                <th className="px-4 py-2.5 font-medium">Standard (&le;20 pages)</th>
                <th className="px-4 py-2.5 font-medium">Bulk (&gt;20 pages)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08] text-white/80 font-mono">
              <tr>
                <td className="px-4 py-3 font-sans">Double-Sided (Duplex B&amp;W)</td>
                <td className="px-4 py-3">₹2.00 / page</td>
                <td className="px-4 py-3 text-emerald-400">₹0.85 / page</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-sans">Single-Sided (Simplex B&amp;W)</td>
                <td className="px-4 py-3">₹3.00 / page</td>
                <td className="px-4 py-3 text-emerald-400">₹1.50 / page</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white/95">
          Membership &amp; Deposit FAQs
        </h2>
        <FaqAccordion items={planFaqs} />
      </section>
    </GeoPageShell>
  );
}
