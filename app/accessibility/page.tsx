import Link from "@/components/site-link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Accessibility information for the PARMA by Nibha website and property inquiries.",
};
export default function Accessibility() {
  return (
    <article className="legal">
      <div className="legal-banner" />
      <span className="eyebrow">PARMA by Nibha / ACCESSIBILITY</span>
      <h1>Room for everyone.</h1>
      <p>
        We want this website to be easy to explore. It includes semantic page
        structure, keyboard-operable navigation, labeled form fields, visible
        focus indicators, reduced-motion support, and descriptive image text.
      </p>
      <h2>Using the website</h2>
      <p>
        Use the “Skip to content” link to move past navigation. Gallery images
        can be opened with a keyboard; use left and right arrows to browse and
        Escape to close. The estate map can also be explored using its labeled
        buttons. Your device’s reduced-motion setting disables decorative
        animation.
      </p>
      <h2>Physical accessibility</h2>
      <p>
        Property and residence accessibility details have not yet been verified.
        Concrete estate roads do not establish step-free access to houses or
        facilities. Please include your access requirements in your inquiry so
        the team can discuss the specific spaces and arrangements.
      </p>
      <h2>Feedback</h2>
      <p>
        If you encounter a barrier, please describe the page and issue in your
        inquiry or use the contact details provided in your property
        correspondence. A direct accessibility contact will be added once
        supplied by the owner.
      </p>
      <Link className="underlined-link" href="/contact">
        Share your access needs ↗
      </Link>
    </article>
  );
}
