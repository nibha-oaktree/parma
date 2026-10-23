import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { TreePine } from "lucide-react";
export const metadata: Metadata = {
  title: "Contact & Inquire",
  description:
    "Plan your PARMA experience. Inquire about private residences, camping, RV stays, wellness retreats, weddings, private events, workshops, or artist residencies.",
};
export default function Contact() {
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
              Near Nevada City, California.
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
            <p>
              Direct contact email and social links will appear here once
              provided by the owner.
            </p>
          </div>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
