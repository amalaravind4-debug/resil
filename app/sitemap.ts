import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const EDITORIAL_LAST_MODIFIED = new Date("2026-12-27T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.urls.siteUrl;
  const liveLastModified = new Date();
  const ogImage = `${baseUrl}/images/og-resilience.jpg`;
  const galleryImages = [
    `${baseUrl}/gallery/resilience-study-hall-aisle.jpg`,
    `${baseUrl}/gallery/resilience-cabins-side-perspective.jpg`,
    `${baseUrl}/gallery/resilience-cabin-storage-locker.jpg`,
    `${baseUrl}/gallery/resilience-printing-scanning-station.jpg`,
    `${baseUrl}/gallery/resilience-ro-water-purifier.jpg`,
    `${baseUrl}/gallery/resilience-exterior-signboard.jpg`,
  ];

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
    isLiveSynced?: boolean;
    images?: string[];
  }> = [
    {
      path: "",
      changeFrequency: "weekly",
      priority: 1.0,
      isLiveSynced: true,
      images: [ogImage, ...galleryImages],
    },
    {
      path: "/best-reading-room-thiruvananthapuram",
      changeFrequency: "weekly",
      priority: 0.95,
      isLiveSynced: true,
      images: [ogImage],
    },
    {
      path: "/plans-and-pricing",
      changeFrequency: "daily",
      priority: 0.95,
      isLiveSynced: true,
      images: [ogImage],
    },
    {
      path: "/student-partnership-programme",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [ogImage],
    },
    {
      path: "/facilities",
      changeFrequency: "monthly",
      priority: 0.9,
      images: galleryImages,
    },
    {
      path: "/kuravankonam-study-cabins",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [ogImage, `${baseUrl}/gallery/resilience-exterior-signboard.jpg`],
    },
    { path: "/areas/kowdiar-pattom-plamood-ambalamukku", changeFrequency: "monthly", priority: 0.85 },
    {
      path: "/areas/medical-college-ulloor-kesavadasapuram-murinjapalam",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      path: "/areas/vazhuthacaud-vellayambalam-sasthamangalam",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    { path: "/areas/peroorkada-marappalam-palayam-thampanoor", changeFrequency: "monthly", priority: 0.85 },
    { path: "/exams/upsc-kas-study-hall-trivandrum", changeFrequency: "monthly", priority: 0.85 },
    { path: "/exams/neet-pg-kpsc-ca-reading-room", changeFrequency: "monthly", priority: 0.85 },
    { path: "/reviews", changeFrequency: "weekly", priority: 0.85, isLiveSynced: true },
    { path: "/guides", changeFrequency: "monthly", priority: 0.8 },
    {
      path: "/guides/public-libraries-vs-paid-reading-rooms-trivandrum",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/privacy-policy",
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.isLiveSynced ? liveLastModified : EDITORIAL_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images ? { images: route.images } : {}),
  }));
}
