// Run after the Vinext build. All fixtures are in-memory and outbound calls are blocked.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, readdirSync, realpathSync } from "node:fs";
import { resolve } from "node:path";

const require = createRequire(realpathSync("node_modules/wrangler/package.json"));
const { Miniflare } = require("miniflare");
const root = resolve("dist/server");
const scripts = readdirSync(root, { recursive: true }).filter(file => file.endsWith(".js"));
const modules = ["index.js", ...scripts.filter(file => file !== "index.js")].map(file => ({
  type: "ESModule", path: resolve(root, file),
}));

async function exercise(review) {
  const worker = new Miniflare({
    host: "127.0.0.1", port: 0, modulesRoot: root, modules,
    compatibilityDate: "2026-05-15", compatibilityFlags: ["nodejs_compat"],
    d1Databases: ["DB"], r2Buckets: ["BUCKET"],
    bindings: review ? { COMMUNITY_PREVIEW: "1", COMMUNITY_MEMORY: "Private festival fixture" } : {},
    outboundService: () => new Response("offline", { status: 403 }),
  });
  async function read(path, status = 200) {
    const result = await worker.dispatchFetch("http://127.0.0.1" + path);
    assert.equal(result.status, status, path);
    return result.text();
  }
  try {
    const db = await worker.getD1Database("DB");
    for (const file of readdirSync("drizzle").filter(file => file.endsWith(".sql")).sort()) {
      const sql = readFileSync("drizzle/" + file, "utf8");
      for (const statement of sql.split("--> statement-breakpoint")) {
        if (statement.trim()) await db.prepare(statement.trim()).run();
      }
    }
    const create = await read("/create");
    const gather = await read("/gather");
    assert.match(create, /The Creative Collective/);
    assert.match(gather, /The PARMA Archives/);
    for (const page of [create, gather]) {
      assert.ok(page.includes('href="/contact?interest=General%20Inquiry"'));
      assert.ok(!page.includes('href="/meet-the-founder'));
      assert.ok(!page.includes("images.unsplash.com/"));
    }
    assert.equal(gather.includes("Private festival fixture"), review);
    assert.equal(gather.includes("Festival photographs"), review);
    assert.equal(JSON.parse(await read("/api/inquiries")).connected, false);
    await read("/api/admin/homepage", 403);
    const ids = [];
    for (const [visible, featured, alt, mime, album] of [
      [1, 1, "Test archive caption", "image/png", "PARMA Archives"],
      [0, 1, "Private", "image/png", "PARMA Archives"],
      [1, 0, "Unfeatured", "image/png", "PARMA Archives"],
      [1, 1, "  ", "image/png", "PARMA Archives"],
      [1, 1, "Video", "video/mp4", "PARMA Archives"],
      [1, 1, "Unrelated", "image/png", "Other"],
    ]) {
      const id = crypto.randomUUID();
      ids.push(id);
      await db.prepare(`INSERT INTO media_assets
        (id,name,alt,category,album,mime,bytes,storage_key,variants,is_public,featured,created_at)
        VALUES (?, 'test', ?, 'COMMUNITY', ?, ?, 1, 'fixture', '{}', ?, ?, 1)`)
        .bind(id, alt, album, mime, visible, featured).run();
    }
    const populated = await read("/gather");
    assert.ok(populated.includes("/media/" + ids[0]));
    assert.ok(populated.includes("Test archive caption"));
    for (const id of ids.slice(1)) assert.ok(!populated.includes(id));
    await read("/media/" + ids[1], 404);
    await db.prepare("UPDATE media_assets SET is_public=0 WHERE id=?").bind(ids[0]).run();
    assert.ok(!(await read("/gather")).includes(ids[0]));
    console.log("PASS", review ? "review" : "default", "community links, privacy, archive filtering and withdrawal, disconnected inquiries");
  } finally {
    await worker.dispose();
  }
}
await exercise(false);
await exercise(true);
