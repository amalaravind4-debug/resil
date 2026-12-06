import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Facilities, Clean Washrooms, 50–150 Seat Focus & Wi-Fi Specs | Resilience",
  description:
    "Verified reading room specs in Kuravankonam, Thiruvananthapuram: ~130 cabins within our 50–150 seat distraction-free standard, 13-hour AC (8:30 AM–9:30 PM), exhaust-ventilated washrooms, discussion & dining rooms, Bookie AI & Bookiementor.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/facilities`,
  },
  openGraph: {
    title: "Facilities, Ergonomic Seating & 50–150 Seat Spec | Resilience",
    description:
      "Measured reading room specifications in Kuravankonam: back-and-spine ergonomic chairs, spacious recline clearance, above-ground hall, 13h AC, and RO water.",
    url: `${siteConfig.urls.siteUrl}/facilities`,
  },
};

const FACILITY_SPEC_ROWS = [
  {
    category: "Curated Seat Capacity",
    spec: "We deliberately keep each Resilience branch—including affiliated or planned future spaces—within 50–150 seats (~130 cabins total here) to guarantee a distraction-free environment.",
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
    spec: "Acoustic-isolated silent study hall separated from an enclosed 4-seat Discussion Room, closed-door Dining Room, and quiet Prayer Room.",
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

export default function FacilitiesPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Facilities & Specs", path: "/facilities" },
      ]}
      eyebrow="Verified Infrastructure · Kuravankonam 695003"
      title="Built for 12-hour exam focus without distraction"
      directAnswer="Resilience Reading Room is intentionally sized within 50–150 seats (~130 cabins) at Market Road, Kuravankonam so students stay free from large-hall distractions. Amenities include 13-hour daily AC (8:30 AM – 9:30 PM), 24/7 access with inverter backup, individual desk sockets, dual-band fiber Wi-Fi, exhaust-ventilated washrooms, RO water, separated discussion/dining/prayer zones, and ₹0.85/page QR printing."
    >
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-white/95">
          Facility Specifications Matrix
        </h2>
        <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#111318]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-white/[0.08] bg-white/[0.02] text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium w-44">Area</th>
                <th className="px-4 py-3 font-medium">Measured Provision at Resilience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08]">
              {FACILITY_SPEC_ROWS.map((row) => (
                <tr key={row.category}>
                  <td className="px-4 py-3.5 font-medium text-emerald-400 align-top">
                    {row.category}
                  </td>
                  <td className="px-4 py-3.5 text-white/75 leading-relaxed">
                    {row.spec}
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
