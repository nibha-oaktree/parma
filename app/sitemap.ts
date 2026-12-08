import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/content";
import { published } from "@/lib/cms-server";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [houses, events, posts] = await Promise.all([
    published("residences"),
    published("events"),
    published("journal"),
  ]);
  const paths = new Set([
    "/", "/philosophy", "/healing-earth", "/around-parma", "/activities",
    ...nav.map((x) => x[1]),
    "/camp-rv",
    "/gallery",
    "/events",
    "/privacy",
    "/terms",
    "/accessibility",
    ...houses.map((x) => `/stay/${x.id}`),
    ...events.map((x) => `/events/${x.data.slug}`),
    ...posts
      .filter(
        (x) => String(x.data.date) <= new Date().toISOString().slice(0, 10),
      )
      .map((x) => `/journal/${x.data.slug}`),
  ]);
  return [...paths].map((path) => ({
    url: site.origin + path,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
