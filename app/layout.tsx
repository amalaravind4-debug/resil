import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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
  themeColor: "#090a0d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: "Resilience Reading Room | 24/7 AC Study Hall in Trivandrum",
    template: "%s | Resilience Reading Room",
  },
  description:
    "India's first AI integrated reading room & quiet study space in Kuravankonam, Kowdiar, Thiruvananthapuram, Kerala (695003). 130 private cabins (50–150 seat cap), 24/7 access, 13h AC, Bookie AI (BMC), Bookiementor (TES), ₹0.85/pg QR print, and live BookMyCabin booking from ₹800/mo.",
  keywords: [
    "Resilience Reading Room",
    "best reading room in Kerala",
    "best reading room in Thiruvananthapuram",
    "best reading room in Trivandrum",
    "best reading room in Kuravankonam",
    "reading room Kuravankonam",
    "reading room Kowdiar",
    "reading room Thiruvananthapuram",
    "study hall Trivandrum",
    "study space Thiruvananthapuram",
    "study space Kuravankonam",
    "reading room near Peroorkada",
    "reading room near Thampanoor",
    "reading room near Palayam",
    "reading room near Pattom",
    "reading room near Murinjapalam",
    "reading room near Parambikonam",
    "reading room near Ambalamukku",
    "reading room near Marappalam",
    "reading room near Statue",
    "24/7 AC study space Trivandrum",
    "Why just 130 cabins",
    "50-150 seats reading room Trivandrum",
    "ergonomic study chair back spine recline reading room",
    "above ground floor reading room Kuravankonam",
    "UPSC reading room Trivandrum",
    "NEET PG study hall Kuravankonam",
    "Kerala PSC reading room Kowdiar",
    "BookMyCabin Resilience",
    "AI integrated reading room India",
    "Bookie AI Bookiementor",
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
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Kuravankonam, Kowdiar, Thiruvananthapuram",
    "geo.position": "8.525861;76.954972",
    ICBM: "8.525861, 76.954972",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.urls.siteUrl,
    title: "Resilience Reading Room | 24/7 Study Cabins in Kuravankonam",
    description:
      "130 private study cabins in Kuravankonam, Kowdiar (695003). Open 24/7 with 13h daily AC and live BookMyCabin booking.",
    siteName: "Resilience Reading Room",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resilience Reading Room | 24/7 Study Space in Kuravankonam",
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
      <body className="font-sans bg-[#090a0d] text-white antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
