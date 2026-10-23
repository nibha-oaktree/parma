import type { MetadataRoute } from "next";
import { site, nav, residences } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...nav.map((x) => x[1]),
    ...residences.map((x) => `/stay/${x.slug}`),
    "/privacy",
    "/terms",
    "/accessibility",
  ].map((path) => ({
    url: site.origin + path,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
