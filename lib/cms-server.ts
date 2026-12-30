import { env } from "cloudflare:workers";
import { cache } from "react";
import {
  defaults,
  settingsDefault,
  type Resource,
  type ContentRecord,
  type ContentData,
} from "./cms-shared";
export type CmsEnv = {
  SITE_MODE?: string;
  VERIFIED_SENDER?: string;
  DB?: D1Database;
  BUCKET?: R2Bucket;
  ADMIN_OWNER_EMAIL?: string;
  RESEND_API_KEY?: string;
  INQUIRY_FROM_EMAIL?: string;
  INQUIRY_TO_EMAIL?: string;
  RATE_LIMIT_SALT?: string;
  GOLD_COUNTRY_PREVIEW?: string;
  ACTIVITIES_PREVIEW?: string;
  ESTATE_MAP_PREVIEW?: string;
  FOUNDER_PREVIEW?: string;
  COMMUNITY_PREVIEW?: string;
  COMMUNITY_MEMORY?: string;
  SEASONS_PREVIEW?: string;
};
export const runtime = () => env as unknown as CmsEnv;
export const tables: Record<Resource, string> = {
  homepage: "home_content",
  settings: "site_settings",
  residences: "residence_content",
  facilities: "facility_content",
  events: "events",
  journal: "journal_posts",
  social: "social_profiles",
};
export function database() {
  const db = runtime().DB;
  if (!db) throw new Error("The content database is not connected.");
  return db;
}
export function parseRecord(row: Record<string, unknown>): ContentRecord {
  return {
    id: String(row.id),
    draft: JSON.parse(String(row.draft)),
    published: row.published ? JSON.parse(String(row.published)) : null,
    state: String(row.state),
    version: Number(row.version),
    updatedAt: Number(row.updated_at),
  };
}
export async function records(resource: Resource): Promise<ContentRecord[]> {
  const result = await database()
    .prepare(`SELECT * FROM ${tables[resource]} ORDER BY updated_at DESC`)
    .all();
  const rows = result.results.map(parseRecord);
  for (const seed of defaults(resource)) {
    if (!rows.some((x) => x.id === seed.id))
      rows.push({
        id: seed.id,
        draft: seed.data,
        published: seed.data,
        state: "published",
        version: 0,
        updatedAt: 0,
      });
  }
  return rows;
}
export const published = cache(
  async (resource: Resource): Promise<{ id: string; data: ContentData }[]> => {
    try {
      return (await records(resource))
        .filter((x) => x.published !== null && x.state !== "unpublished")
        .map((x) => ({ id: x.id, data: x.published! }));
    } catch (error) {
      console.error(
        "Public content unavailable",
        resource,
        error instanceof Error ? error.message : "database failure",
      );
      return defaults(resource);
    }
  },
);
export async function publishedOne(resource: Resource, id?: string) {
  const row = (await published(resource)).find((x) => !id || x.id === id)?.data;
  if (resource !== "settings") return row;
  // Upgrade legacy settings at read time, preserving explicitly cleared profiles.
  return { ...settingsDefault, ...row, location: settingsDefault.location };
}
export async function mediaReferences(id: string) {
  const needle = `/media/${id}`;
  const references: string[] = [];
  for (const [resource, table] of Object.entries(tables)) {
    const r = await database()
      .prepare(
        `SELECT id FROM ${table} WHERE published IS NOT NULL AND state != 'unpublished' AND instr(published, ?) > 0`,
      )
      .bind(needle)
      .all<{ id: string }>();
    for (const row of r.results) references.push(`${resource}: ${row.id}`);
  }
  return references;
}
export const publicMedia = cache(async (category?: string, album?: string, kind?: "image") => {
  try {
    const r = await database()
      .prepare(
        `SELECT id,name,description,alt,category,album,mime,variants,featured,social_url,sort_order FROM media_assets WHERE is_public=1 ${category ? "AND category=?" : ""} ${album ? "AND album=?" : ""} ${kind === "image" ? "AND mime LIKE 'image/%'" : ""} ORDER BY featured DESC,sort_order ASC,created_at DESC LIMIT 60`,
      )
      .bind(...[category, album].filter(Boolean))
      .all();
    return r.results;
  } catch {
    return [];
  }
});
