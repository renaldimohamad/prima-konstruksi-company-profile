import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const websiteUrl = siteConfig.websiteUrl;

  return {
    rules: {
      userAgent: "*",
      ...(websiteUrl ? { allow: "/" } : { disallow: "/" }),
    },
    ...(websiteUrl
      ? {
          host: websiteUrl,
          sitemap: new URL("/sitemap.xml", websiteUrl).toString(),
        }
      : {}),
  };
}
