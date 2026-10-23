import { requireAdmin, adminError, privateHeaders } from "@/lib/admin-auth";
import { database, records, runtime } from "@/lib/cms-server";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const admin = await requireAdmin(request);
    const db = database();
    const canSeeInquiries = admin.role !== "editor";
    const total = canSeeInquiries
      ? await db
          .prepare("SELECT COUNT(*) as total FROM inquiries")
          .first<{ total: number }>()
      : null;
    const fresh = canSeeInquiries
      ? await db
          .prepare(
            "SELECT COUNT(*) as total FROM inquiries i LEFT JOIN inquiry_management m ON m.inquiry_id=i.id WHERE coalesce(m.stage,'new')='new'",
          )
          .first<{ total: number }>()
      : null;
    const events = (await records("events")).filter(
      (x) =>
        x.published &&
        x.state !== "unpublished" &&
        !x.published.completed &&
        String(x.published.date) >= new Date().toISOString().slice(0, 10),
    );
    const residences = (await records("residences")).filter(
      (x) => x.published && x.state !== "unpublished",
    );
    const media = await db
      .prepare("SELECT COUNT(*) as total FROM media_assets")
      .first<{ total: number }>();
    const recent = await db
      .prepare(
        "SELECT resource,record_id,action,created_at FROM content_revisions ORDER BY created_at DESC LIMIT 8",
      )
      .all();
    return Response.json(
      {
        admin,
        stats: {
          inquiries: total?.total ?? null,
          newInquiries: fresh?.total ?? null,
          events: events.length,
          residences: residences.length,
          media: media?.total || 0,
        },
        recent: recent.results,
        services: {
          database: !!runtime().DB,
          storage: !!runtime().BUCKET,
          email: !!(
            runtime().RESEND_API_KEY &&
            runtime().INQUIRY_FROM_EMAIL &&
            runtime().INQUIRY_TO_EMAIL
          ),
        },
      },
      { headers: privateHeaders },
    );
  } catch (e) {
    return adminError(e);
  }
}
