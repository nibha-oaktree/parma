import { reviewMode, inquiryEnabled } from "@/lib/launch";
import Link from "@/components/site-link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for PARMA by Nibha in Nevada City, California.",
};
export default function Privacy() {
  return (
    <article className="legal">
      <h1>Privacy</h1>
      <h2>What you share</h2>
      <p>When you email us, we receive your address and what you choose to tell us. We use these details to reply. Please leave out payment details, medical information and identity documents.</p>
      {reviewMode() ? (
        <p>This private review simulates messages and requests to stay. Use invented details. The calendar remembers test dates in your tab. No email is sent.</p>
      ) : inquiryEnabled() ? (
        <p>Get in touch asks for your name, email and message. Say hello asks for your email and message. We store inquiries in Cloudflare D1 and use Resend for notifications and confirmations. A temporary hashed network identifier limits spam. A saved inquiry may remain on file even if email delivery fails.</p>
      ) : (
        <p>The email link opens your email app. The site has no inquiry or reservation form. We receive your message only if you send it.</p>
      )}
      <h2>Other services</h2>
      <p>Sign-in may use essential cookies. External fonts may request your network address. Following a social link takes you to another service with its own privacy policy.</p>
      <h2>Your choices</h2>
      <p>To ask about your information, correct it or request removal, email us.</p>
      <Link href="/contact">Get in touch</Link>
    </article>
  );
}
