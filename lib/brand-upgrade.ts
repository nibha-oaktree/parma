import { BRAND_NAME, rebrandContent, rebrandText } from "./brand";
import { settingsDefault } from "./cms-shared";
const upgradeId = "brand-parma-by-nibha-v1";
const contentTables = ["site_settings", "home_content", "residence_content", "facility_content", "events", "journal_posts", "social_profiles"] as const;

/** One-time content backfill. Preserve revisions, IDs, URLs, files and accounts.
 * Version predicates prevent concurrent owner saves from being overwritten.
 */
export async function applyBrandUpgrade(db: D1Database) {
  if (await db.prepare("SELECT id FROM content_revisions WHERE id=?").bind(upgradeId).first()) return;
  const now = Date.now();
  await db.prepare("INSERT OR IGNORE INTO site_settings (id,draft,published,state,version,updated_at,updated_by) VALUES ('site',?,?,'published',1,?,?)")
    .bind(JSON.stringify(settingsDefault), JSON.stringify(settingsDefault), now, upgradeId).run();
  const updates: D1PreparedStatement[] = [];
  let settingsSnapshot: Record<string, unknown> = settingsDefault;
  for (const table of contentTables) {
    const { results } = await db.prepare(`SELECT id,draft,published,version FROM ${table}`).all<{id: string; draft: string; published: string | null; version: number}>();
    for (const row of results) {
      const transform = (raw: string) => {
        const data = rebrandContent(JSON.parse(raw));
        if (table === "site_settings" && row.id === "site") data.name = BRAND_NAME;
        return data;
      };
      const draft = transform(row.draft);
      const draftJSON = JSON.stringify(draft);
      const publishedJSON = row.published ? JSON.stringify(transform(row.published)) : null;
      if (table === "site_settings" && row.id === "site") settingsSnapshot = draft;
      if (draftJSON === row.draft && publishedJSON === row.published) continue;
      updates.push(db.prepare(`UPDATE ${table} SET draft=?,published=?,version=version+1,updated_at=?,updated_by=? WHERE id=? AND version=?`)
        .bind(draftJSON, publishedJSON, now, upgradeId, row.id, row.version));
    }
  }
  const { results: media } = await db.prepare("SELECT id,name,description,alt FROM media_assets").all<{id: string; name: string; description: string; alt: string}>();
  for (const row of media) {
    const values = [row.name, row.description, row.alt].map(rebrandText);
    if (values.every((v, i) => v === [row.name, row.description, row.alt][i])) continue;
    updates.push(db.prepare("UPDATE media_assets SET name=?,description=?,alt=? WHERE id=? AND name=? AND description=? AND alt=?")
      .bind(...values, row.id, row.name, row.description, row.alt));
  }
  for (let offset = 0; offset < updates.length; offset += 50) {
    const results = await db.batch(updates.slice(offset, offset + 50));
    if (results.some(r => !r.meta.changes)) throw new Error("Brand update will retry after a concurrent content change.");
  }
  await db.prepare("INSERT OR IGNORE INTO content_revisions (id,resource,record_id,data,action,actor,created_at) VALUES (?,'settings','site',?,'rebrand','Site branding update',?)")
    .bind(upgradeId, JSON.stringify(settingsSnapshot), now).run();
}
let upgrade: Promise<void> | undefined;
export async function ensureBrandUpgrade(db?: D1Database) {
  if (!db) return;
  upgrade ??= applyBrandUpgrade(db);
  try { await upgrade; } catch (error) {
    upgrade = undefined;
    console.error("Brand content update pending", error instanceof Error ? error.message : "database unavailable");
  }
}
