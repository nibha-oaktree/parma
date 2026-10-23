import { database, runtime } from "@/lib/cms-server";
import { requireAdmin } from "@/lib/admin-auth";
export const dynamic = "force-dynamic";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    if (!/^[a-f0-9-]{36}$/.test(id))
      return new Response("Not found", { status: 404 });
    const asset = await database()
      .prepare("SELECT * FROM media_assets WHERE id=?")
      .bind(id)
      .first();
    if (!asset) return new Response("Not found", { status: 404 });
    if (!asset.is_public)
      try {
        await requireAdmin(request);
      } catch {
        return new Response("Not found", { status: 404 });
      }
    const bucket = runtime().BUCKET;
    if (!bucket) return new Response("Storage unavailable", { status: 503 });
    const variants = JSON.parse(String(asset.variants));
    const size = new URL(request.url).searchParams.get("size") || "original";
    const key = variants[size] || variants.original;
    const partial = request.headers.has("range");
    const object = await bucket.get(
      key,
      partial ? { range: request.headers } : undefined,
    );
    if (!object) return new Response("Not found", { status: 404 });
    const h = new Headers({
      "Content-Type": object.httpMetadata?.contentType || String(asset.mime),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": asset.is_public
        ? "public,max-age=60"
        : "private,no-store",
      "Accept-Ranges": "bytes",
      ETag: object.httpEtag,
    });
    const range = object.range as
      { offset?: number; length?: number; suffix?: number } | undefined;
    if (partial && range) {
      const offset =
        range.offset ??
        Math.max(0, object.size - (range.suffix || object.size));
      const length = range.length ?? object.size - offset;
      h.set(
        "Content-Range",
        `bytes ${offset}-${offset + length - 1}/${object.size}`,
      );
      h.set("Content-Length", String(length));
    }
    if (!partial) h.set("Content-Length", String(object.size));
    return new Response(object.body, {
      status: partial && object.range ? 206 : 200,
      headers: h,
    });
  } catch {
    return new Response("Media unavailable", { status: 404 });
  }
}
