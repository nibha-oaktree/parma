import { env } from "cloudflare:workers";
import { inquirySchema } from "@/lib/inquiry-validation";
type InquiryEnv = {
  DB?: D1Database;
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  RATE_LIMIT_SALT?: string;
};
function config() {
  return env as unknown as InquiryEnv;
}
function connected(e: InquiryEnv) {
  return !!(
    e.DB &&
    e.RESEND_API_KEY &&
    e.INQUIRY_TO_EMAIL &&
    e.INQUIRY_FROM_EMAIL &&
    e.RATE_LIMIT_SALT
  );
}
const headers = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json",
};
function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers });
}
export async function GET() {
  return reply({ connected: connected(config()) });
}
export async function POST(request: Request) {
  const e = config();
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin)
    return reply(
      { saved: false, error: "Please submit your inquiry from this website." },
      403,
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply({ saved: false, error: "Expected a JSON inquiry." }, 415);
  if (Number(request.headers.get("content-length") || 0) > 22000)
    return reply({ saved: false, error: "Your inquiry is too long." }, 413);
  let input: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 22000)
      return reply({ saved: false, error: "Your inquiry is too long." }, 413);
    input = JSON.parse(raw);
  } catch {
    return reply({ saved: false, error: "Please check your inquiry details." }, 400);
  }
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success)
    return reply({ saved: false, error: parsed.error.issues[0].message }, 400);
  const data = parsed.data;
  const now = Date.now();
  if (now - data.startedAt < 2500 || now - data.startedAt > 86400000)
    return reply(
      {
        saved: false,
        error:
          "Please take a moment to review your details, then try again. If this page has been open for a day, refresh it first.",
      },
      400,
    );
  if (!connected(e))
    return reply(
      {
        saved: false,
        error:
          "Inquiry delivery is not yet connected. Your inquiry has not been saved or sent. Please return once the property team has completed setup.",
      },
      503,
    );
  let reference: string | undefined;
  let saveAttempted = false;
  let saved = false;
  let emailAccepted = false;
  try {
    const address = request.headers.get("cf-connecting-ip") || "local-preview";
    const hash = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(
        `${e.RATE_LIMIT_SALT}:${address}:${Math.floor(now / 3600000)}`,
      ),
    );
    const key = Array.from(new Uint8Array(hash), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
    await e
      .DB!.prepare("DELETE FROM inquiry_rate_limits WHERE expires_at < ?")
      .bind(now)
      .run();
    const limit = await e
      .DB!.prepare(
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
        { status: 429, headers: { ...headers, "Retry-After": "3600" } },
      );
    const id = crypto.randomUUID();
    const details = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      interest: data.interest,
      arrival: data.arrival,
      departure: data.departure,
      guests: data.guests,
      accommodation: data.accommodation,
      message: data.message,
      source: data.source,
      consent: data.consent,
      eventType: data.eventType,
      eventDate: data.eventDate,
      setting: data.setting,
      budget: data.budget,
    };
    reference = id;
    saveAttempted = true;
    const insertion = await e
      .DB!.prepare(
        "INSERT INTO inquiries (id,created_at,name,email,interest,details,status,consent_at,privacy_version) VALUES (?,?,?,?,?,?,?,?,?)",
      )
      .bind(
        id,
        now,
        data.name,
        data.email,
        data.interest,
        JSON.stringify(details),
        "saved",
        now,
        "2026-10-23",
      )
      .run();
    if (insertion.success === false) throw new Error("Inquiry save was not confirmed.");
    saved = true;
    const text = Object.entries(details)
      .filter(([k]) => k !== "consent")
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    try {
      const response = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${e.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `parma-${id}`,
        },
        body: JSON.stringify([
          {
            from: e.INQUIRY_FROM_EMAIL,
            to: [e.INQUIRY_TO_EMAIL],
            reply_to: data.email,
            subject: `PARMA by Nibha inquiry: ${data.interest}`,
            text: `New PARMA by Nibha inquiry ${id}\n\n${text}`,
          },
          {
            from: e.INQUIRY_FROM_EMAIL,
            to: [data.email],
            subject: "Your inquiry at PARMA by Nibha",
            text: `Thank you for reaching out to PARMA by Nibha. We’ve received your inquiry and look forward to connecting with you.\n\nReference: ${id}\nInterest: ${data.interest}\n\nThis is an inquiry acknowledgment, not a confirmed reservation.\n\nPARMA by Nibha · Sierra Nevada foothills, California`,
          },
        ]),
        signal: AbortSignal.timeout(15000),
      });
      emailAccepted = response.ok;
    } catch {
      emailAccepted = false;
    }
    const statusUpdate = await e
      .DB!.prepare("UPDATE inquiries SET status = ? WHERE id = ?")
      .bind(emailAccepted ? "email_accepted" : "email_failed", id)
      .run();
    if (statusUpdate.success === false) throw new Error("Inquiry status update was not confirmed.");
    if (!emailAccepted)
      return reply(
        {
          saved: true,
          reference: id,
          emailAccepted: false,
          message: "Your inquiry has been saved, but email delivery could not be confirmed.",
          error: `Your inquiry has been saved (reference ${id}), but email delivery could not be confirmed. Please do not submit it again. The property team must check the inquiry database and retry the notification.`,
        },
        502,
      );
    return reply({
      saved: true,
      emailAccepted: true,
      message:
        "Thank you for reaching out to PARMA by Nibha. We’ve received your inquiry and look forward to connecting with you.",
      reference: id,
    });
  } catch {
    if (saved)
      return reply(
        {
          saved: true,
          reference,
          emailAccepted,
          message: emailAccepted
            ? "Your inquiry has been saved. The email service accepted the notifications, but we could not update its delivery status."
            : "Your inquiry has been saved, but email delivery could not be confirmed.",
          error: emailAccepted
            ? `Your inquiry has been saved (reference ${reference}) and the email service accepted the notifications, but we could not update its delivery status. Please do not submit it again. This is not a confirmed reservation.`
            : `Your inquiry has been saved (reference ${reference}), but email delivery could not be confirmed. Please do not submit it again. This is not a confirmed reservation.`,
        },
        502,
      );
    if (saveAttempted)
      return reply(
        {
          saved: null,
          reference,
          message: "We could not confirm whether your inquiry was saved.",
          error: `We could not confirm whether your inquiry was saved (reference ${reference}). Please do not submit it again until the property team has checked this reference. This is not a confirmed reservation.`,
        },
        500,
      );
    return reply(
      {
        saved: false,
        error:
          "Your inquiry has not been saved or sent. Please try again later.",
      },
      500,
    );
  }
}
