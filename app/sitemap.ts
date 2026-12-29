import type { MetadataRoute } from "next";
import { nav } from "@/lib/content";
import { published, publishedOne, runtime } from "@/lib/cms-server";
import { hasFounderStory } from "@/lib/founder-story";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [houses, events, posts, home] = await Promise.all([
    published("residences"),
    published("events"),
    published("journal"),
    publishedOne("homepage", "home"),
  ]);
  const settings = await publishedOne("settings", "site");
  const paths = new Set([
    "/", "/philosophy", "/healing-earth", "/around-parma", "/activities",
    ...nav.map((x) => x[1]),
    "/camp-rv",
    "/gallery",
    "/events",
    "/privacy",
    "/terms",
    "/accessibility",
    ...(runtime().FOUNDER_PREVIEW !== "1" && hasFounderStory(home) ? ["/meet-the-founder"] : []),
    ...houses.map((x) => `/stay/${x.id}`),
    ...events.map((x) => `/events/${x.data.slug}`),
    ...posts
      .filter(
        (x) => String(x.data.date) <= new Date().toISOString().slice(0, 10),
      )
      .map((x) => `/journal/${x.data.slug}`),
  ]);
  return [...paths].map((path) => ({
    url: new URL(String(settings?.webAddress)).origin + path,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
