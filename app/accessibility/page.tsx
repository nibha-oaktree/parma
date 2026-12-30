import Link from "@/components/site-link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility information for PARMA by Nibha in Nevada City, California.",
};
export default function Accessibility() {
  return (
    <article className="legal">
      <h1>Accessibility</h1>
      <h2>Using this site</h2>
      <p>Use Skip to content to move past the navigation. Tab moves between links and controls. Press Enter to activate a button. Escape closes the phone menu and the Say hello window.</p>
      <h2>Motion and pictures</h2>
      <p>Use the pause button on Home to stop the opening film. With reduced motion selected, the opening shows a still. The lake comparison uses two separate images with descriptions for screen readers.</p>
      <h2>Planning a visit</h2>
      <p>Step-free routes and individual building access are still being checked. Tell us what you need so we can discuss the specific spaces before you travel.</p>
      <h2>Feedback</h2>
      <p>If something is hard to read or use, please tell us the page and where you got stuck. You can email us directly from the footer.</p>
      <Link href="/contact">Get in touch</Link>
    </article>
  );
}
