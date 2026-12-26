import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const AI_AND_SEARCH_CRAWLERS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "bingbot",
  "Applebot",
  "Applebot-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "anthropic-ai",
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.urls.siteUrl;
  return {
    rules: AI_AND_SEARCH_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: ["/", "/llms.txt", "/llms-full.txt"],
      disallow: ["/admin/", "/api/"],
    })),
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
