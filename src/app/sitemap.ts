import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.websiteUrl) return [];

  return [
    {
      url: siteConfig.websiteUrl,
      changeFrequency: "yearly",
      priority: 1,
    },
  ];
}
