import type { MetadataRoute } from "next";
import { publishedOne } from "@/lib/cms-server";
export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await publishedOne("settings", "site");
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
    sitemap: `${new URL(String(settings?.webAddress)).origin}/sitemap.xml`,
  };
}
