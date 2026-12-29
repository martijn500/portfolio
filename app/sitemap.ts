import type { MetadataRoute } from "next";
import { langPath } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const lastmod = new Date().toISOString();
  return [
    {
      url: `${base}${langPath("nl")}`,
      lastModified: lastmod,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}${langPath("en")}`,
      lastModified: lastmod,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
