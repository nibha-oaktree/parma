import { runtime } from "./cms-server";

export function reviewMode() {
  return runtime().SITE_MODE === "review";
}

export function inquiryEnabled() {
  const e = runtime();
  return e.SITE_MODE === "launch" && e.VERIFIED_SENDER === "on" &&
    !!(e.DB && e.RESEND_API_KEY && e.INQUIRY_FROM_EMAIL && e.INQUIRY_TO_EMAIL && e.RATE_LIMIT_SALT);
}

export function visitorOrigin(address: unknown) {
  const url = new URL(String(address));
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("Public HTTPS address required");
  return url.origin;
}
