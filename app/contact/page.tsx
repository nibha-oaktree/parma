import { reviewMode, inquiryEnabled } from "@/lib/launch";
import { publishedOne } from "@/lib/cms-server";
import { settingsDefault } from "@/lib/cms-shared";
import type { Metadata } from "next";
import { creativeDefaults } from "@/lib/creative-content";
import { MessageForm } from "@/components/visitor-message";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Get in touch",
  description: "Write to PARMA by Nibha in Nevada City, California.",
};

export default async function Contact() {
  const settings = (await publishedOne("settings", "site")) || settingsDefault;
  const email = String(settings.email || "");
  const forms = reviewMode() || inquiryEnabled();
  const open = reviewMode() && settings.stayStatus === "Open";
  const narrative = { ...creativeDefaults, ...((await publishedOne("homepage", "home")) || {}) };
  return (
    <section className="estate-home guest-page">
      <div className="estate-width">
        <h1>{open ? String(narrative.invitationTitle) : "Get in touch"}</h1>
        <p>{open ? String(narrative.invitationText) : "PARMA is not taking stays at the moment. If the land, the lake or an idea has caught your attention, we'd love to hear from you."}</p>
        {forms && <MessageForm email={email} />}
        {email && <p className="guest-direct">{forms && "Or email us directly: "}<a href={"mailto:"+email}>{email}</a></p>}
      </div>
    </section>
  );
}
