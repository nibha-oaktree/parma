import { requireAdmin, adminError, privateHeaders } from "@/lib/admin-auth";
import { records, database } from "@/lib/cms-server";
import { changeContent, resourceName } from "@/lib/cms-actions";
export const dynamic = "force-dynamic";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  try {
    await requireAdmin(request);
    const resource = resourceName((await params).resource);
    const url = new URL(request.url);
    if (url.searchParams.has("revisions")) {
      const r = await database()
        .prepare(
          "SELECT * FROM content_revisions WHERE resource=? AND record_id=? ORDER BY created_at DESC LIMIT 30",
        )
        .bind(resource, url.searchParams.get("revisions"))
        .all();
      return Response.json(
        { revisions: r.results },
        { headers: privateHeaders },
      );
    }
    return Response.json(
      { records: await records(resource) },
      { headers: privateHeaders },
    );
  } catch (e) {
    return adminError(e);
  }
}
export async function POST(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  try {
    const admin = await requireAdmin(request);
    if (Number(request.headers.get("content-length") || 0) > 150000)
      throw new Error("Content is too large.");
    const result = await changeContent(
      resourceName((await params).resource),
      await request.json(),
      admin,
    );
    return Response.json(result, { headers: privateHeaders });
  } catch (e) {
    return adminError(e);
  }
}
