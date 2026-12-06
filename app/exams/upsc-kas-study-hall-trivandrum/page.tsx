import type { Metadata } from "next";
import GeoPageShell from "@/components/GeoPageShell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "UPSC & KAS Study Hall in Trivandrum (Kuravankonam) | Resilience Reading Room",
  description:
    "Focused UPSC & Kerala Administrative Service (KAS) study cabins in Kuravankonam. Intentionally kept within 50–150 seats (~130 cabins) for zero distraction, lockable storage, 13h AC, ₹0.85/pg QR PDF printing, and Bookiementor (TES).",
  alternates: {
    canonical: `${siteConfig.urls.siteUrl}/exams/upsc-kas-study-hall-trivandrum`,
  },
  openGraph: {
    title: "UPSC & KAS Study Hall in Kuravankonam | Resilience Reading Room",
    description:
      "50–150 seat zero-distraction study hall (~130 cabins) in Kuravankonam with spine-focused ergonomic chairs, lockable storage, and ₹0.85/pg QR printing.",
    url: `${siteConfig.urls.siteUrl}/exams/upsc-kas-study-hall-trivandrum`,
  },
};

const UPSC_FEATURES = [
  {
    title: "50–150 Seat Distraction-Free Scale",
    detail:
      "We limit every branch we operate or plan strictly within 50–150 seats (~130 cabins in Kuravankonam) so hall movement stays calm without oversized crowd noise.",
  },
  {
    title: "Lockable Two-Door Storage for Mains Books",
    detail:
      "Keep heavy core textbooks, test-series binders, newspapers, and laptop accessories secured inside your overhead two-door locker instead of carrying heavy bags daily.",
  },
  {
    title: "₹0.85/Page Self-Service PDF Printing",
    detail:
      "Print current affairs compilations, monthly notes, and UPSC Prelims/Mains mock booklets over Wi-Fi on our on-site Konica Minolta bizhub 195 station.",
  },
  {
    title: "Bookiementor (TES) Daily Goal Structure",
    detail:
      "Pair physical study discipline with Bookiementor (TES) revision planning and Bookie AI (BMC) fast cabin support.",
  },
];

export default function UpscKasStudyHallPage() {
  return (
    <GeoPageShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "UPSC & KAS Study Hall", path: "/exams/upsc-kas-study-hall-trivandrum" },
      ]}
      eyebrow="Civil Services Preparation · Market Road 695003"
      title="UPSC &amp; KAS quiet study cabins in Kuravankonam"
      directAnswer="Resilience Reading Room gives UPSC and Kerala Administrative Service (KAS) aspirants in Thiruvananthapuram private wooden cabins kept intentionally within a 50–150 seat range (~130 cabins total) for zero distraction. Every desk includes acoustic side panels, a lockable overhead book cabinet, 13-hour daily AC (8:30 AM – 9:30 PM), 24/7 access, ₹0.85/page QR note printing, and Bookiementor (TES)."
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {UPSC_FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-white/[0.08] bg-[#111318] p-5 space-y-2"
          >
            <h2 className="text-base font-semibold text-white/95">{f.title}</h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              {f.detail}
            </p>
          </div>
        ))}
      </section>
    </GeoPageShell>
  );
}
