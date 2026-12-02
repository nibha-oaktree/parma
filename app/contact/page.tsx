import { publicResidences } from "@/lib/public-content";
import { published, publishedOne } from "@/lib/cms-server";
import { settingsDefault } from "@/lib/cms-shared";
import { SocialLinks } from "@/components/public-cms";
import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { TreePine } from "lucide-react";
export const metadata: Metadata = {
  title: "Contact & Inquire",
  description:
    "Plan your PARMA by Nibha experience. Inquire about private residences, camping, RV stays, wellness retreats, weddings, private events, workshops, or artist residencies.",
};
export default async function Contact() {
  const settings = (await publishedOne("settings", "site")) || settingsDefault;
  const profiles = await published("social");
  return (
    <section className="section-pad contact-page">
      <div className="contact-page-top" />
      <div className="contact-page-grid">
        <div className="contact-aside">
          <span className="eyebrow">
            EVERY EXPERIENCE STARTS WITH A CONVERSATION
          </span>
          <h1>
            Let’s make
            <br />
            it <em>yours.</em>
          </h1>
          <p>
            Whether you’re planning a quiet escape, an extended stay, a
            celebration, or something entirely your own, we’d love to hear what
            you have in mind.
          </p>
          <div className="contact-context">
            <TreePine size={35} strokeWidth={1} />
            <span className="eyebrow" style={{ marginTop: 20 }}>
              FIND US IN THE FOOTHILLS
            </span>
            <p>
              {String(settings.location)}
              <br />
              Sierra Nevada foothills.
              <br />
              Exact address and arrival details are confirmed directly.
            </p>
            <span className="eyebrow">A NOTE BEFORE YOU INQUIRE</span>
            <p>
              Rates, availability, house specifications, and event arrangements
              are confirmed individually. Sending an inquiry does not reserve a
              stay or event.
            </p>
            <div className="contact-details">
              {settings.email && (
                <a href={`mailto:${settings.email}`}>
                  {String(settings.email)}
                </a>
              )}
              {settings.phone && (
                <a
                  href={`tel:${String(settings.phone).replace(/[^+0-9]/g, "")}`}
                >
                  {String(settings.phone)}
                </a>
              )}
              <SocialLinks profiles={profiles} />
            </div>
          </div>
        </div>
        <InquiryForm houses={(await publicResidences()).map((h) => h.name)} />
      </div>
    </section>
  );
}
