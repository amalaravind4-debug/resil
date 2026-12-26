import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const EDITORIAL_LAST_MODIFIED = new Date("2026-12-26T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.urls.siteUrl;
  const liveLastModified = new Date();

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
    isLiveSynced?: boolean;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0, isLiveSynced: true },
    { path: "/best-reading-room-thiruvananthapuram", changeFrequency: "weekly", priority: 0.95, isLiveSynced: true },
    { path: "/plans-and-pricing", changeFrequency: "daily", priority: 0.95, isLiveSynced: true },
    { path: "/facilities", changeFrequency: "monthly", priority: 0.9 },
    { path: "/kuravankonam-study-cabins", changeFrequency: "monthly", priority: 0.9 },
    { path: "/areas/kowdiar-pattom-plamood-ambalamukku", changeFrequency: "monthly", priority: 0.85 },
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
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.isLiveSynced ? liveLastModified : EDITORIAL_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
