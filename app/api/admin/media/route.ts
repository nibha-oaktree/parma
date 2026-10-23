import { z } from "zod";
import { requireAdmin, adminError, privateHeaders } from "@/lib/admin-auth";
import { database, runtime, mediaReferences } from "@/lib/cms-server";
import { mediaCategories } from "@/lib/cms-shared";
import { uploadLimits, allowedMedia } from "@/lib/media-validation";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const result = await database()
      .prepare(
        "SELECT * FROM media_assets ORDER BY sort_order ASC,created_at DESC LIMIT 1000",
      )
      .all();
    return Response.json(
      { media: result.results, storageConnected: !!runtime().BUCKET },
      { headers: privateHeaders },
    );
  } catch (e) {
    return adminError(e);
  }
}
export async function POST(request: Request) {
  try {
    const admin = await requireAdmin(request);
    const bucket = runtime().BUCKET;
    if (!bucket) throw new Error("Media storage is not connected.");
    if (Number(request.headers.get("content-length") || 0) > uploadLimits.total)
      throw new Error("Upload exceeds 40 MB.");
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || !file.size)
      throw new Error("Choose a file to upload.");
    const video = file.type.startsWith("video/");
    if (file.size > (video ? uploadLimits.video : uploadLimits.image))
      throw new Error(
        video
          ? "Videos must be 30 MB or smaller."
          : "Images must be 12 MB or smaller.",
      );
    const category = String(form.get("category") || "NATURE");
    if (!mediaCategories.includes(category))
      throw new Error("Choose a valid category.");
    const id = String(form.get("replaceId") || crypto.randomUUID());
    if (!/^[a-f0-9-]{36}$/.test(id))
      throw new Error("Invalid media identifier.");
    const existing = await database()
      .prepare("SELECT * FROM media_assets WHERE id=?")
      .bind(id)
      .first();
    if (existing && existing.is_public && admin.role === "editor")
      throw new Error("Only administrators can replace published media.");
    if (
      existing &&
      (await mediaReferences(id)).length &&
      form.get("confirmReplace") !== "true"
    )
      throw new Error(
        "This asset is published. Confirm replacement to change it everywhere it appears.",
      );
    const prefix = `assets/${id}/${crypto.randomUUID()}`;
    const variants: Record<string, string> = {};
    const uploaded: string[] = [];
    let total = 0;
    let committed = false;
    try {
      for (const [size, part] of [
        ["original", file],
        ["medium", form.get("medium")],
        ["small", form.get("small")],
      ] as const) {
        if (!(part instanceof File)) continue;
        if (video && size !== "original") continue;
        total += part.size;
        if (total > uploadLimits.total) throw new Error("Upload is too large.");
        const bytes = new Uint8Array(await part.arrayBuffer());
        if (!allowedMedia(bytes, part.type))
          throw new Error(
            "Unsupported or invalid file. Use JPEG, PNG, WebP, MP4, or WebM.",
          );
        if (!video && !part.type.startsWith("image/"))
          throw new Error("Image variants must be photographs.");
        const key = `${prefix}/${size}`;
        await bucket.put(key, bytes, {
          httpMetadata: { contentType: part.type },
        });
        uploaded.push(key);
        variants[size] = key;
      }
      const name = String(form.get("name") || file.name).slice(0, 200);
      const alt = String(form.get("alt") || "").slice(0, 1000);
      if (existing) {
        await database()
          .prepare(
            "UPDATE media_assets SET name=?,mime=?,bytes=?,storage_key=?,variants=? WHERE id=?",
          )
          .bind(
            name,
            file.type,
            file.size,
            variants.original,
            JSON.stringify(variants),
            id,
          )
          .run();
        committed = true;
        const old = Object.values(
          JSON.parse(String(existing.variants)),
        ) as string[];
        await bucket
          .delete(old)
          .catch(() => console.error("Old media cleanup requires attention"));
      } else {
        await database()
          .prepare(
            "INSERT INTO media_assets (id,name,description,alt,category,album,mime,bytes,storage_key,variants,is_public,featured,sort_order,social_url,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,0,0,0,?,?)",
          )
          .bind(
            id,
            name,
            "",
            alt,
            category,
            String(form.get("album") || "").slice(0, 100),
            file.type,
            file.size,
            variants.original,
            JSON.stringify(variants),
            "",
            Date.now(),
          )
          .run();
        committed = true;
      }
    } catch (error) {
      if (!committed) await bucket.delete(uploaded);
      throw error;
    }
    return Response.json(
      { saved: true, id, url: `/media/${id}` },
      { headers: privateHeaders },
    );
  } catch (e) {
    return adminError(e);
  }
}
export async function PATCH(request: Request) {
  try {
    const admin = await requireAdmin(request);
    const d = z
      .object({
        id: z.string().uuid(),
        name: z.string().min(1).max(200),
        description: z.string().max(3000),
        alt: z.string().max(1000),
        category: z.enum(mediaCategories as [string, ...string[]]),
        album: z.string().max(100),
        isPublic: z.boolean(),
        featured: z.boolean(),
        sortOrder: z.number().int().min(0).max(100000),
        socialUrl: z
          .string()
          .max(2048)
          .refine(
            (v) => !v || /^https:\/\//.test(v),
            "Use an https:// post URL.",
          ),
      })
      .parse(await request.json());
    const current = await database()
      .prepare("SELECT is_public FROM media_assets WHERE id=?")
      .bind(d.id)
      .first<{ is_public: number }>();
    if (!current) throw new Error("Asset not found.");
    if (admin.role === "editor" && (d.isPublic || !!current.is_public))
      throw new Error(
        "Only administrators can change published media or publish files.",
      );
    if (!d.isPublic && (await mediaReferences(d.id)).length)
      throw new Error(
        "This asset is used by published content. Unassign or unpublish that content first.",
      );
    if (d.isPublic && d.alt.trim() === "")
      throw new Error("Add descriptive alt text before publishing this asset.");
    await database()
      .prepare(
        "UPDATE media_assets SET name=?,description=?,alt=?,category=?,album=?,is_public=?,featured=?,sort_order=?,social_url=? WHERE id=?",
      )
      .bind(
        d.name,
        d.description,
        d.alt,
        d.category,
        d.album,
        d.isPublic ? 1 : 0,
        d.featured ? 1 : 0,
        d.sortOrder,
        d.socialUrl,
        d.id,
      )
      .run();
    return Response.json({ saved: true }, { headers: privateHeaders });
  } catch (e) {
    return adminError(e);
  }
}
export async function DELETE(request: Request) {
  try {
    await requireAdmin(request, ["owner", "admin"]);
    const d = z
      .object({ id: z.string().uuid(), confirmed: z.literal(true) })
      .parse(await request.json());
    const references = await mediaReferences(d.id);
    if (references.length)
      throw new Error(
        `This asset is still used by ${references.join(", ")}. Unassign it before deletion.`,
      );
    const row = await database()
      .prepare("SELECT variants FROM media_assets WHERE id=?")
      .bind(d.id)
      .first<{ variants: string }>();
    if (!row) throw new Error("Asset not found.");
    if (!runtime().BUCKET) throw new Error("Media storage is unavailable.");
    await runtime().BUCKET!.delete(
      Object.values(JSON.parse(row.variants)) as string[],
    );
    await database()
      .prepare("DELETE FROM media_assets WHERE id=?")
      .bind(d.id)
      .run();
    return Response.json({ deleted: true }, { headers: privateHeaders });
  } catch (e) {
    return adminError(e);
  }
}
