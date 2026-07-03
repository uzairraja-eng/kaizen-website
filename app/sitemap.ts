import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://kaizenoutsourcing.com", lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
