import { publicResidences } from "@/lib/public-content";
import { published, publishedOne } from "@/lib/cms-server";
import { settingsDefault } from "@/lib/cms-shared";
import { SocialLinks } from "@/components/public-cms";
import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { creativeDefaults } from "@/lib/creative-content";
import { TreePine } from "lucide-react";
export const metadata: Metadata = {
  title: "Contact & Inquire",
  description:
    "Plan your PARMA by Nibha experience. Inquire about private residences, camping, RV stays, wellness retreats, weddings, private events, workshops, or artist residencies.",
};
export default async function Contact() {
  const settings = (await publishedOne("settings", "site")) || settingsDefault;
  const openForStays = settings.stayStatus === "Open";
  const profiles = await published("social");
  const narrative = { ...creativeDefaults, ...((await publishedOne("homepage", "home")) || {}) };
  return (
    <section className="section-pad contact-page">
      <div className="contact-page-top" />
      <div className="contact-page-grid">
        <div className="contact-aside">
          <span className="eyebrow">
            EVERY EXPERIENCE STARTS WITH A CONVERSATION
          </span>
          <h1>{openForStays ? String(narrative.invitationTitle) : "Get in touch"}</h1>
          <p>{openForStays ? String(narrative.invitationText) : "PARMA is not taking stays at the moment. If the land, the lake or an idea has caught your attention, we'd love to hear from you."}</p>
        </div>
        <div className="contact-form-region">
          <InquiryForm
            openForStays={openForStays}
            houses={(await publicResidences()).map((h) => h.name)}
            publicContact={{
              email: String(settings.email || ""),
              phone: String(settings.phone || ""),
            }}
          />
        </div>
        <div className="contact-context">
          <TreePine size={35} strokeWidth={1} />
          <span className="eyebrow" style={{ marginTop: 20 }}>
            FIND US IN THE FOOTHILLS
          </span>
          <p>
            {String(settings.location)}
            <br />
            Exact address and arrival details are confirmed directly.
          </p>
          {openForStays && <>
          <span className="eyebrow">A NOTE BEFORE YOU INQUIRE</span>
          <p>
            Rates, availability, house specifications, and event arrangements
            are confirmed individually. Sending an inquiry does not reserve a
            stay or event.
          </p>
          </>}
          <div className="contact-details">

            <SocialLinks profiles={profiles} />
          </div>
        </div>
      </div>
    </section>
  );
}
