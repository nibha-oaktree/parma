import Link from "@/components/site-link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PARMA by Nibha handles information submitted through estate inquiries.",
};
export default function Privacy() {
  return (
    <article className="legal">
      <div className="legal-banner" />
      <span className="eyebrow">PARMA by Nibha / YOUR INFORMATION</span>
      <h1>Privacy policy.</h1>
      <p>
        Last updated: October 23, 2026. This website privacy notice describes
        the inquiry system. The property operator’s legal identity, privacy
        contact, and retention schedule are awaiting confirmation before public
        launch.
      </p>
      <h2>Information you choose to share</h2>
      <p>
        The inquiry form collects your name, email, and plans, plus any optional
        contact, date, guest, accommodation, event, or referral details you
        provide. Please avoid sharing sensitive health, financial, or identity
        information.
      </p>
      <h2>How inquiry information is used</h2>
      <p>
        When the inquiry service is connected, your details are stored to manage
        your request. A notification is sent to the property management team and
        a confirmation is sent to your email. Submitting the form does not sign
        you up for marketing.
      </p>
      <h2>Storage and service providers</h2>
      <p>
        The configured inquiry system uses Cloudflare D1 for database storage
        and Resend for transactional email. Email and database configuration
        must be completed before inquiries can be delivered. If the system is
        disconnected, the form clearly reports that your inquiry was not sent.
      </p>
      <h2>Security and spam prevention</h2>
      <p>
        Server-side validation, a hidden anti-spam field, submission timing
        checks, same-origin checks, and limited request rates help protect this
        website. A one-way hash of a request address may be stored temporarily
        for rate limiting; raw addresses are not stored by the inquiry
        application.
      </p>
      <h2>Cookies and external content</h2>
      <p>
        No advertising analytics or marketing cookies have been added. Hosting
        authentication may use essential cookies for private site access.
        Temporary images and fonts may load from Unsplash and Google Fonts,
        which receive normal network request information.
      </p>
      <h2>Your choices</h2>
      <p>
        Share only the optional details you want to provide. To ask about
        access, correction, or deletion, use the contact channel supplied with
        your booking correspondence. A dedicated privacy contact and confirmed
        retention policy must be added by the property operator before public
        launch.
      </p>
      <Link className="underlined-link" href="/contact">
        Return to inquiries ↗
      </Link>
    </article>
  );
}
