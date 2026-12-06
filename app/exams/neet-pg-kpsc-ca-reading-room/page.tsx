import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "NEET-PG, FMGE, KPSC, CA & Remote Work Cabins Kowdiar | Resilience",
  description:
    "24/7 quiet AC study cabins in Kuravankonam, Kowdiar built for NEET-PG, FMGE, Kerala PSC, CA, GATE aspirants & remote workers. High-speed fiber Wi-Fi, desk sockets, from ₹800/mo.",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/exams/neet-pg-kpsc-ca-reading-room`,
  },
  openGraph: {
    title: "NEET-PG, KPSC, CA & Remote Work Cabins | Resilience Reading Room",
    description:
      "24/7 quiet AC study cabins in Kuravankonam with individual desk sockets, dual-band fiber Wi-Fi, recline spacing, and flexible passes from ₹800/mo.",
    url: `${siteConfig.urls.siteUrl}/exams/neet-pg-kpsc-ca-reading-room`,
  },
};

const COHORTS = [
  {
    name: "NEET-PG & FMGE Doctors",
    detail:
      "Uninterrupted late-night cabin hours, steady 13h daytime AC, and high-speed dual-band Wi-Fi for online QBank practice and medical video lecture revisions.",
  },
  {
    name: "Kerala PSC, SSC & Banking",
    detail:
      "Strict hall silence within our 50–150 seat design paired with ₹0.85/page bulk self-print for rank-file PDFs and daily practice sheets.",
  },
  {
    name: "CA, CMA, ACCA & GATE",
    detail:
      "Ergonomic mesh chair, 4000K eye-friendly LED desk bar, and dedicated desk socket for full-day marathon problem solving.",
  },
  {
    name: "Remote Professionals & Writers",
    detail:
      "Quiet focus away from busy coffee shops: predictable monthly cabin pricing from ₹1,600–₹1,800/mo, separate dining room, and enclosed Discussion Room for quick calls.",
  },
];

export default function NeetPgKpscCaPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "NEET-PG, KPSC, CA & Remote Work", path: "/exams/neet-pg-kpsc-ca-reading-room" },
      ]}
      eyebrow="Medical, Finance, PSC & Deep Work · Kowdiar"
      title="Reading room for NEET-PG, KPSC, CA &amp; focused remote work"
      directAnswer="Open 24/7 on Market Road, Kuravankonam, Resilience Reading Room supports NEET-PG, FMGE, Kerala PSC, CA, GATE learners, and remote professionals needing quiet Wi-Fi and dependable desk power. Unlike noisy cafes or restricted public halls, laptops are welcome at every cabin with dedicated sockets, inverter backup, and flexible plans starting at ₹800/month."
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {COHORTS.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-white/[0.08] bg-[#111318] p-5 space-y-2"
          >
            <h2 className="text-base font-semibold text-emerald-400">{item.name}</h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </section>
    </GeoPageShell>
  );
}
