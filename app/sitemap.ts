import type { MetadataRoute } from "next";
import { publishedOne } from "@/lib/cms-server";
import { finishedPages } from "@/lib/visitor-pages";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await publishedOne("settings", "site");
  return finishedPages.map((path) => ({
    url: new URL(String(settings?.webAddress)).origin + path,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
