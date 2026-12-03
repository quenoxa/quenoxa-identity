import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Public sitemap intentionally includes only the corporate gateway
 * and excludes all individual executive portfolio routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
