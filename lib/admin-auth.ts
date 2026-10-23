import { roleAllowed } from "./access-policy";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { database, runtime } from "./cms-server";
export type Admin = {
  id: string;
  email: string;
  role: "owner" | "admin" | "editor";
};
export class AccessError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export async function adminIdentity(): Promise<Admin | null> {
  const user = await getChatGPTUser();
  if (!user) return null;
  const db = database();
  const owner = runtime().ADMIN_OWNER_EMAIL?.trim().toLowerCase();
  if (owner && user.email.toLowerCase() === owner) {
    await db
      .prepare(
        "INSERT INTO admin_users (id,email,role,active,created_at) VALUES (?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET id=excluded.id,role=excluded.role,active=1",
      )
      .bind(user.userId, owner, "owner", 1, Date.now())
      .run();
    return { id: user.userId, email: owner, role: "owner" };
  }
  const row = await db
    .prepare("SELECT * FROM admin_users WHERE email=? AND active=1")
    .bind(user.email.toLowerCase())
    .first<{ id: string; email: string; role: string }>();
  if (!row) return null;
  if (!["admin", "editor"].includes(row.role)) return null;
  return { id: user.userId, email: row.email, role: row.role as Admin["role"] };
}
export async function requireAdmin(
  request?: Request,
  roles: Admin["role"][] = ["owner", "admin", "editor"],
) {
  if (request && !["GET", "HEAD"].includes(request.method)) {
    if (request.headers.get("origin") !== new URL(request.url).origin)
      throw new AccessError(
        403,
        "This action must originate from the dashboard.",
      );
  }
  const admin = await adminIdentity();
  if (!admin)
    throw new AccessError(
      403,
      "An authorized administrator account is required.",
    );
  if (!roleAllowed(admin.role, roles))
    throw new AccessError(403, "Your role cannot perform this action.");
  return admin;
}
export const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
  Vary: "Cookie",
};
export function adminError(error: unknown) {
  return Response.json(
    {
      error:
        error instanceof AccessError
          ? error.message
          : error instanceof Error
            ? error.message
            : "The action could not be completed.",
    },
    {
      status: error instanceof AccessError ? error.status : 400,
      headers: privateHeaders,
    },
  );
}
