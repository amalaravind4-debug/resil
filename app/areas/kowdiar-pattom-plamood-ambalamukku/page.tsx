import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Reading Room for Kowdiar, Pattom, Plammoodu & Ambalamukku | Resilience",
  description:
    "Commute guide from Kowdiar, Pattom, Plammoodu, Ambalamukku, Nanthankode, Muttada, and Vellayambalam to Resilience Reading Room on Market Road, Kuravankonam 695003.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/areas/kowdiar-pattom-plamood-ambalamukku`,
  },
  openGraph: {
    title: "Kowdiar, Pattom, Plammoodu & Ambalamukku Study Hall Guide | Resilience",
    description:
      "Commute times (4–8 minutes) to Resilience Reading Room on Market Road, Kuravankonam 695003 with 2-wheeler parking.",
    url: `${siteConfig.urls.siteUrl}/areas/kowdiar-pattom-plamood-ambalamukku`,
  },
};

const CORRIDOR_ZONES = [
  { zone: "Kuravankonam & Kowdiar", details: "Major civil services coaching corridor, residential PGs, and student hostels within walking distance." },
  { zone: "Pattom & Plammoodu", details: "Medical, UPSC, Kerala PSC, and engineering test-prep hubs just 5 minutes from Market Road." },
  { zone: "Nanthankode & Vellayambalam", details: "Central Thiruvananthapuram residential neighborhoods connected in 6–8 minutes with dedicated 2-wheeler parking." },
];

export default function CatchmentCommutePage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Kowdiar–Pattom–Plammoodu Guide", path: "/areas/kowdiar-pattom-plamood-ambalamukku" },
      ]}
      eyebrow="Thiruvananthapuram Commute Guide"
      title="Serving Kowdiar, Pattom, Plammoodu &amp; Ambalamukku"
      directAnswer="Resilience Reading Room sits off Market Road in Kuravankonam (PIN 695003), placing it 4 minutes from Ambalamukku and Muttada, 5 minutes from Pattom and Plammoodu, and 6–8 minutes from Nanthankode, PMG, Kesavadasapuram, Ulloor, and Vellayambalam—with dedicated two-wheeler parking and 24/7 entry."
    >
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-white/95">
            Estimated Travel Times to Kuravankonam
          </h2>
          <div className="rounded-xl border border-white/[0.08] bg-[#111318] divide-y divide-white/[0.08]">
            {siteConfig.transitHubs.map((hub) => (
              <div
                key={hub.area}
                className="px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
              >
                <span className="text-white/85">{hub.area}</span>
                <span className="font-mono text-xs text-emerald-400 shrink-0">
                  {hub.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-white/95">
            Nearby Study &amp; Coaching Corridors
          </h2>
          <div className="space-y-3">
            {CORRIDOR_ZONES.map((item) => (
              <div
                key={item.zone}
                className="rounded-xl border border-white/[0.08] bg-[#111318] p-4 space-y-1"
              >
                <h3 className="text-sm font-semibold text-emerald-400">
                  {item.zone}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </GeoPageShell>
  );
}
