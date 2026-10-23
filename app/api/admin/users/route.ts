import { z } from "zod";
import { requireAdmin, adminError, privateHeaders } from "@/lib/admin-auth";
import { database, runtime } from "@/lib/cms-server";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await requireAdmin(request, ["owner"]);
    return Response.json(
      {
        users: (
          await database()
            .prepare(
              "SELECT id,email,role,active FROM admin_users ORDER BY created_at",
            )
            .all()
        ).results,
      },
      { headers: privateHeaders },
    );
  } catch (e) {
    return adminError(e);
  }
}
export async function POST(request: Request) {
  try {
    await requireAdmin(request, ["owner"]);
    const d = z
      .object({
        email: z
          .string()
          .email()
          .transform((v) => v.toLowerCase()),
        role: z.enum(["admin", "editor"]),
        active: z.boolean(),
      })
      .parse(await request.json());
    if (d.email === runtime().ADMIN_OWNER_EMAIL?.toLowerCase())
      throw new Error("The site owner cannot be changed here.");
    await database()
      .prepare(
        "INSERT INTO admin_users (id,email,role,active,created_at) VALUES (?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET role=excluded.role,active=excluded.active",
      )
      .bind(crypto.randomUUID(), d.email, d.role, d.active ? 1 : 0, Date.now())
      .run();
    return Response.json({ saved: true }, { headers: privateHeaders });
  } catch (e) {
    return adminError(e);
  }
}
