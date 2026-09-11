import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://kaizenoutsourcing.com",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://kaizenoutsourcing.com/software",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://kaizenoutsourcing.com/tax",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://kaizenoutsourcing.com/accounting",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
