import Link from "@/components/site-link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Terms",
  description: "Terms information for PARMA by Nibha in Nevada City, California.",
};
export default function Terms() {
  return (
    <article className="legal">
      <h1>Terms</h1>
      <h2>Visiting PARMA</h2>
      <p>We are not taking stays at the moment. Contacting us is an inquiry. We do not take payment on this site. It does not confirm a reservation or permission to visit. Please wait for written arrangements before making travel plans.</p>
      <h2>On the land</h2>
      <p>We arrange activities individually. Ask about supervision, weather, equipment and permissions before planning an activity. Conditions on the water and on trails can change.</p>
      <h2>Beyond the estate</h2>
      <p>Check opening times and access with the people who run each place. The regional guide is for planning. Stock images illustrate activities.</p>
      <h2>Questions</h2>
      <p>Contact us for current details before making plans.</p>
      <Link href="/contact">Get in touch</Link>
    </article>
  );
}
