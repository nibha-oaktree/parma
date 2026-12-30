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
      <p>Get in touch asks for your name, email and message. Say hello needs only your email and message. Please leave out payment details, medical information and identity documents.</p>
      <h2>Requests to stay</h2>
      <p>We ask for your preferred home, dates, guest count, first and last name, email and phone with country code. Comments are optional. We use this information to check nights, keep a record of the request and reply. Your comments go only to PARMA. A reference identifies the request. Nothing is charged.</p>
      <h2>How we use your message</h2>
      <p>We use your details to respond. When delivery is connected, the site stores your inquiry and sends a notification and a confirmation. If the email fails, the saved message and reference can still be used to follow up. These messages do not subscribe you to marketing.</p>
      <h2>Access and storage</h2>
      <p>In this private review, the form runs a simulation. It does not store your test message or send email. The connected service uses Cloudflare D1 for inquiries and Resend for notifications. A temporary hashed network identifier helps limit spam.</p>
      <h2>Other services</h2>
      <p>Sign-in may use essential cookies. External fonts may request your network address. Following a social link takes you to another service with its own privacy policy.</p>
      <h2>Your choices</h2>
      <p>To ask about your information, correct it or request removal, email us. Please include your reference if you have one.</p>
      <Link href="/contact">Get in touch</Link>
    </article>
  );
}
