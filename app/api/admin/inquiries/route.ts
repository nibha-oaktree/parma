import { z } from "zod";
import { requireAdmin, adminError, privateHeaders } from "@/lib/admin-auth";
import { database } from "@/lib/cms-server";
export const dynamic = "force-dynamic";
const csv = (v: unknown) =>
  `"${String(v ?? "")
    .replace(/^[=+@\-\t\r]/, "'")
    .replaceAll('"', '""')}"`;
export async function GET(request: Request) {
  try {
    await requireAdmin(request, ["owner", "admin"]);
    const url = new URL(request.url);
    const query = (url.searchParams.get("q") || "").slice(0, 200);
    const type = url.searchParams.get("type") || "";
    const stage = url.searchParams.get("stage") || "";
    const r = await database()
      .prepare(
        "SELECT i.*,coalesce(m.stage,'new') as stage,coalesce(m.notes,'') as notes FROM inquiries i LEFT JOIN inquiry_management m ON i.id=m.inquiry_id WHERE (?='' OR i.name LIKE ? OR i.email LIKE ? OR i.details LIKE ?) AND (?='' OR i.interest=?) AND (?='' OR coalesce(m.stage,'new')=?) ORDER BY i.created_at DESC LIMIT 2000",
      )
      .bind(
        query,
        `%${query}%`,
        `%${query}%`,
        `%${query}%`,
        type,
        type,
        stage,
        stage,
      )
      .all();
    if (url.searchParams.get("export") === "csv") {
      const keys = [
        "id",
        "created_at",
        "name",
        "email",
        "interest",
        "stage",
        "status",
        "details",
        "notes",
      ];
      return new Response(
        [
          keys.join(","),
          ...r.results.map((row) => keys.map((k) => csv(row[k])).join(",")),
        ].join("\r\n"),
        {
          headers: {
            ...privateHeaders,
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": 'attachment; filename="parma-inquiries.csv"',
          },
        },
      );
    }
    return Response.json({ inquiries: r.results }, { headers: privateHeaders });
  } catch (e) {
    return adminError(e);
  }
}
export async function POST(request: Request) {
  try {
    const admin = await requireAdmin(request, ["owner", "admin"]);
    const data = z
      .object({
        id: z.string().uuid(),
        stage: z.enum(["new", "contacted", "pending", "closed"]),
        notes: z.string().max(12000),
      })
      .parse(await request.json());
    if (
      !(await database()
        .prepare("SELECT id FROM inquiries WHERE id=?")
        .bind(data.id)
        .first())
    )
      throw new Error("Inquiry not found.");
    await database()
      .prepare(
        "INSERT INTO inquiry_management (inquiry_id,stage,notes,updated_at,updated_by) VALUES (?,?,?,?,?) ON CONFLICT(inquiry_id) DO UPDATE SET stage=excluded.stage,notes=excluded.notes,updated_at=excluded.updated_at,updated_by=excluded.updated_by",
      )
      .bind(data.id, data.stage, data.notes, Date.now(), admin.id)
      .run();
    return Response.json({ saved: true }, { headers: privateHeaders });
  } catch (e) {
    return adminError(e);
  }
}
