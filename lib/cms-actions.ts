import { mayPublish } from "./access-policy";
import { z } from "zod";
import {
  schemas,
  defaults,
  resources,
  validateForPublish,
  type Resource,
} from "./cms-shared";
import { database, records, tables } from "./cms-server";
import { AccessError, type Admin } from "./admin-auth";
export function resourceName(value: string): Resource {
  if (!resources.includes(value as Resource))
    throw new AccessError(404, "Unknown collection.");
  return value as Resource;
}
const command = z.object({
  id: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
  version: z.number().int().min(0),
  action: z.enum(["save", "publish", "unpublish", "restore", "delete"]),
  data: z.unknown().optional(),
  revisionId: z.string().optional(),
});
export async function changeContent(
  resource: Resource,
  input: unknown,
  admin: Admin,
) {
  const c = command.parse(input);
  const db = database();
  const existing = (await records(resource)).find((x) => x.id === c.id);
  if ((existing?.version || 0) !== c.version)
    throw new AccessError(
      409,
      "This content changed in another session. Reload before saving.",
    );
  if (c.action === "unpublish" && ["homepage", "settings"].includes(resource))
    throw new Error(
      "Use homepage section visibility instead of unpublishing site configuration.",
    );
  if (
    c.action === "delete" &&
    ["settings", "homepage", "residences", "facilities"].includes(resource)
  )
    throw new Error("This collection uses unpublish instead of deletion.");
  if (
    ["publish", "unpublish", "delete"].includes(c.action) &&
    !mayPublish(admin.role)
  )
    throw new AccessError(
      403,
      "Editors can save drafts; an administrator must publish.",
    );
  const old = existing || {
    id: c.id,
    draft: null,
    published: null,
    state: "draft",
    version: 0,
    updatedAt: 0,
  };
  let data = c.action === "save" ? schemas[resource].parse(c.data) : old.draft;
  if (c.action === "restore") {
    const rev = await db
      .prepare(
        "SELECT data FROM content_revisions WHERE id=? AND resource=? AND record_id=?",
      )
      .bind(c.revisionId || "", resource, c.id)
      .first<{ data: string }>();
    if (!rev) throw new Error("Revision not found.");
    data = schemas[resource].parse(JSON.parse(rev.data));
  }
  if (c.action === "publish") {
    if (!data) throw new Error("Save a draft before publishing.");
    validateForPublish(resource, data);
    const refs = [
      ...JSON.stringify(data).matchAll(/\/media\/([a-f0-9-]{36})/g),
    ].map((x) => x[1]);
    for (const id of new Set(refs)) {
      const asset = await db
        .prepare("SELECT alt,mime FROM media_assets WHERE id=?")
        .bind(id)
        .first<{ alt: string; mime: string }>();
      if (!asset) throw new Error("A selected media asset no longer exists.");
      if (!asset.alt.trim())
        throw new Error(
          "Add alt text to every selected media asset before publishing.",
        );
      if (data.heroVideo === `/media/${id}` && !asset.mime.startsWith("video/"))
        throw new Error("The hero video must be a video file.");
      if (
        [data.image, data.heroImage, data.logo, data.favicon].includes(
          `/media/${id}`,
        ) &&
        !asset.mime.startsWith("image/")
      )
        throw new Error("Choose a photograph for image fields.");
    }
    if (["events", "journal"].includes(resource)) {
      const duplicate = (await records(resource)).find(
        (x) =>
          x.id !== c.id &&
          x.published?.slug === data!.slug &&
          x.state !== "unpublished",
      );
      if (duplicate)
        throw new Error("Another published entry already uses this URL slug.");
    }
  }
  const published = c.action === "publish" ? data : old.published;
  const state =
    c.action === "unpublish"
      ? "unpublished"
      : c.action === "publish"
        ? "published"
        : old.state;
  const now = Date.now();
  const table = tables[resource];
  if (c.action === "delete") {
    if (old.published && old.state !== "unpublished")
      throw new Error("Unpublish this entry before deleting it.");
    await db
      .prepare(`DELETE FROM ${table} WHERE id=? AND version=?`)
      .bind(c.id, c.version)
      .run();
  } else if (c.version === 0) {
    const initial = defaults(resource).find((x) => x.id === c.id);
    await db
      .prepare(
        `INSERT INTO ${table} (id,draft,published,state,version,updated_at,updated_by) VALUES (?,?,?,?,1,?,?)`,
      )
      .bind(
        c.id,
        JSON.stringify(data),
        published
          ? JSON.stringify(published)
          : initial
            ? JSON.stringify(initial.data)
            : null,
        state,
        now,
        admin.id,
      )
      .run();
  } else {
    const r = await db
      .prepare(
        `UPDATE ${table} SET draft=?,published=?,state=?,version=version+1,updated_at=?,updated_by=? WHERE id=? AND version=?`,
      )
      .bind(
        JSON.stringify(data),
        published ? JSON.stringify(published) : null,
        state,
        now,
        admin.id,
        c.id,
        c.version,
      )
      .run();
    if (!r.meta.changes)
      throw new AccessError(
        409,
        "This content was updated elsewhere. Reload it.",
      );
  }
  await db
    .prepare(
      "INSERT INTO content_revisions (id,resource,record_id,data,action,actor,created_at) VALUES (?,?,?,?,?,?,?)",
    )
    .bind(
      crypto.randomUUID(),
      resource,
      c.id,
      JSON.stringify(data || old.draft),
      c.action,
      admin.email,
      now,
    )
    .run();
  if (c.action === "publish" && data) {
    const ids = [
      ...JSON.stringify(data).matchAll(/\/media\/([a-f0-9-]{36})/g),
    ].map((x) => x[1]);
    for (const id of new Set(ids))
      await db
        .prepare("UPDATE media_assets SET is_public=1 WHERE id=?")
        .bind(id)
        .run();
  }
  return { saved: true, action: c.action };
}
