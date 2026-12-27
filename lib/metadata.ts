import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-resilience.jpg",
  width: 1200,
  height: 630,
  alt: "Resilience Reading Room 24/7 AC study cabins in Kuravankonam, Thiruvananthapuram",
};

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = `${siteConfig.urls.siteUrl}${path}`;
  const resolvedOgTitle = ogTitle ?? `${title} | ${siteConfig.brand.name}`;
  const resolvedOgDesc = ogDescription ?? description;
  const resolvedImage = ogImage ?? DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.brand.name,
      url: canonicalUrl,
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      images: [resolvedImage],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      images: [resolvedImage.url],
    },
  };
}
