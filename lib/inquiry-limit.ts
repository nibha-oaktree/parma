export async function inquiryLimit(request:Request,db:D1Database,salt:string,now:number) {
    const address = request.headers.get("cf-connecting-ip") || "local-preview";
    const hash = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(
        `${salt}:${address}:${Math.floor(now / 3600000)}`,
      ),
    );
    const key = Array.from(new Uint8Array(hash), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
    await db.prepare("DELETE FROM inquiry_rate_limits WHERE expires_at < ?")
      .bind(now)
      .run();
    const limit = await db.prepare(
        "INSERT INTO inquiry_rate_limits (key,count,expires_at) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count",
      )
      .bind(key, now + 3600000)
      .first<{ count: number }>();
    if (!limit || limit.count > 5)
      return Response.json(
        {
          saved: false,
          error:
            "You have sent several inquiries recently. Please try again in one hour.",
        },
        { status: 429, headers: { "Cache-Control":"no-store", "Retry-After": "3600" } },
      );
  return null;
}
