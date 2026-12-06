import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title:
    "Public Reading Halls vs Paid Private Study Cabins in Thiruvananthapuram | Resilience",
  description:
    "Objective comparison between public institutional reading halls and private 24/7 AC study cabins capped at 50–150 seats at Resilience Reading Room Kuravankonam: laptops, outside books, sockets, Wi-Fi & hours.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/guides/public-libraries-vs-paid-reading-rooms-trivandrum`,
  },
  openGraph: {
    title: "Public Reading Halls vs. Paid Study Cabins in Thiruvananthapuram",
    description:
      "Compare laptops, hours, desk sockets, lockable storage, and 50–150 seat quiet study standards in Kuravankonam.",
    url: `${siteConfig.urls.siteUrl}/guides/public-libraries-vs-paid-reading-rooms-trivandrum`,
  },
};

const COMPARISON_MATRIX = [
  {
    criterion: "Operating Hours",
    publicLib: "Daytime library hours; closed late nights & public holidays",
    resilience: "Open 24/7 year-round with inverter backup",
  },
  {
    criterion: "Laptops & Personal Notes",
    publicLib: "Restrictions on laptops inside AC sections & bringing outside textbooks",
    resilience: "Laptops, tablets, personal notes & reference books welcome at every seat",
  },
  {
    criterion: "Seat Capacity & Focus",
    publicLib: "Unreserved high-footfall public reading rooms",
    resilience: "Capped strictly at 50–150 seats (~130 cabins) for a distraction-free environment",
  },
  {
    criterion: "Lockable Storage",
    publicLib: "Personal belongings carried home every evening",
    resilience: "Private numbered cabins with lockable two-door overhead cabinets",
  },
  {
    criterion: "Desk Power & Wi-Fi",
    publicLib: "Shared power sockets and strict public Wi-Fi limits",
    resilience: "Individual desk socket + dual-band fiber Wi-Fi + 4000K task light",
  },
  {
    criterion: "Location & Plans",
    publicLib: "Central civic institutional libraries",
    resilience: "Market Road, Kuravankonam · Passes from ₹800/mo, Dedicated ₹1,600–₹1,800/mo",
  },
];

export default function PublicLibrariesVsCabinsGuidePage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Study Guides", path: "/guides" },
        {
          name: "Public Reading Halls vs. Paid Study Cabins",
          path: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
        },
      ]}
      eyebrow="Thiruvananthapuram Aspirant Comparison"
      title="Public reading halls vs. paid private study cabins"
      directAnswer="Public institutional libraries provide traditional daytime book reading with open seating, whereas private 24/7 study cabins at Resilience Reading Room in Kuravankonam (capped within 50–150 seats for zero distraction, starting at ₹800/mo pass or ₹1,600–₹1,800/mo dedicated seat) welcome laptops, outside textbooks, lockable storage, personal power outlets, and 13-hour AC."
    >
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-white/95">
          Side-by-Side Practical Comparison
        </h2>
        <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111318]">
          <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
            <thead className="border-b border-white/[0.08] bg-white/[0.02] text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Factor</th>
                <th className="px-4 py-3 font-medium">Typical Public Reading Halls</th>
                <th className="px-4 py-3 font-medium text-emerald-400">
                  Resilience Reading Room (Kuravankonam)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08]">
              {COMPARISON_MATRIX.map((row) => (
                <tr key={row.criterion}>
                  <td className="px-4 py-3.5 font-medium text-white/90">
                    {row.criterion}
                  </td>
                  <td className="px-4 py-3.5 text-white/65">{row.publicLib}</td>
                  <td className="px-4 py-3.5 text-emerald-300/90 font-medium">
                    {row.resilience}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </GeoPageShell>
  );
}
