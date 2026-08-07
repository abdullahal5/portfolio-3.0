import { PROJECTS } from "@/content/projects";
import type { MetadataRoute } from "next";

const BASE = "https://yourdomain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, priority: 1, changeFrequency: "monthly" },
    { url: `${BASE}/work`, priority: 0.8, changeFrequency: "monthly" },
    ...PROJECTS.map((p) => ({
      url: `${BASE}/work/${p.slug}`,
      priority: 0.6 as const,
    })),
  ];
}
