import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { DEFAULT_OG_IMAGE } from "@/lib/metadata";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "400 700",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eae8e3" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: "Reading Room in Trivandrum | Resilience Kuravankonam",
    template: "%s | Resilience",
  },
  description:
    "India's first AI integrated reading room in Kuravankonam, Trivandrum (Thiruvananthapuram). 130 24/7 AC cabins, ₹0.85/pg QR print & booking from ₹800/mo.",
  keywords: [
    "Resilience Reading Room",
    "best reading room in India",
    "best reading room in Kerala",
    "best reading room in Thiruvananthapuram",
    "best reading room in Kuravankonam",
    "India's first AI integrated reading room",
    "reading room Kuravankonam Kowdiar",
    "self-study library Thiruvananthapuram",
    "study library near me Trivandrum",
    "24/7 AC study hall Thiruvananthapuram",
    "private study cabins Trivandrum",
    "reading room near Pattom Plammoodu Ambalamukku",
    "reading room near Peroorkada Palayam Thampanoor",
    "reading room near Medical College Ulloor Kesavadasapuram",
    "reading room near Vazhuthacaud Vellayambalam Sasthamangalam",
    "UPSC KAS study hall Thiruvananthapuram",
    "NEET PG KPSC CA GATE reading room Trivandrum",
    "BookMyCabin Resilience Reading Room",
    "Bookie AI Bookiementor study cabins",
    "Student Partnership Programme Resilience Reading Room",
    "QR self print reading room Trivandrum",
  ],
  authors: [{ name: "Resilience Reading Room" }],
  creator: "Resilience Reading Room",
  publisher: "Resilience Reading Room",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: siteConfig.urls.siteUrl,
    types: {
      "text/plain": [
        { url: `${siteConfig.urls.siteUrl}/llms.txt`, title: "LLMs.txt — Resilience Reading Room" },
        { url: `${siteConfig.urls.siteUrl}/llms-full.txt`, title: "Full AI Reference — Resilience Reading Room" },
      ],
    },
  },
  other: {
    "msvalidate.01": "1C48A12AE668CB83AA4E2A9AA3135B6B",
    "geo.region": "IN-KL",
    "geo.placename": "Kuravankonam, Kowdiar, Thiruvananthapuram",
    "geo.position": "8.525861;76.954972",
    ICBM: "8.525861, 76.954972",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.urls.siteUrl,
    title: "Reading Room in Trivandrum | Resilience Kuravankonam",
    description:
      "130 private study cabins in Kuravankonam, Kowdiar (695003). Open 24/7 with 13h daily AC and live BookMyCabin booking.",
    siteName: "Resilience Reading Room",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reading Room in Trivandrum | Resilience Kuravankonam",
    description:
      "130 private study cabins, 13h daily AC (8:30 AM – 9:30 PM), fiber Wi-Fi, and live booking on BookMyCabin from ₹800/mo.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans bg-[#161513] text-[#efe9de] antialiased selection:bg-[#72be59]/25 selection:text-[#efe9de]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
