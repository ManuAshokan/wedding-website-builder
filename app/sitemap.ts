import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "/",
      lastModified: new Date("2026-12-12"),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: "/invites",
      lastModified: new Date("2026-12-12"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
  ];
}
