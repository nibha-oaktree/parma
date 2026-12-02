import Link from "@/components/site-link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Website and inquiry terms for PARMA by Nibha private nature estate.",
};
export default function Terms() {
  return (
    <article className="legal">
      <div className="legal-banner" />
      <span className="eyebrow">PARMA by Nibha / WEBSITE TERMS</span>
      <h1>A few ground rules.</h1>
      <p>
        Last updated: October 23, 2026. These website terms are preliminary and
        require confirmation by the property operator before public launch.
        Booking agreements and property rules are not yet supplied.
      </p>
      <h2>Inquiries and reservations</h2>
      <p>
        Information on this site is an introduction to PARMA by Nibha. An inquiry does
        not create a booking, rental agreement, event approval, or guarantee of
        availability. Rates, deposits, cancellation conditions, and all
        reservation terms must be agreed directly in writing.
      </p>
      <h2>Property information</h2>
      <p>
        Unknown house specifications, prices, camping and RV details, and other
        arrangements are labeled for confirmation. Illustrative stock images are
        temporary placeholders and do not depict the actual estate. The
        conceptual map does not represent the property’s actual layout or
        navigation.
      </p>
      <h2>Activities and facilities</h2>
      <p>
        All experiences depend on availability, permissions, appropriate
        supervision, safety arrangements, and applicable requirements. Lake
        activities, swimming, and fishing permissions are not confirmed.
        Workshop access requires confirmed equipment arrangements and safety
        policies. No event capacity or use is represented as legally approved.
      </p>
      <h2>Accuracy and changes</h2>
      <p>
        Facilities, availability, and website information may change. Confirm
        all material details directly before making travel plans or commitments.
        Property-specific rules, the operator’s legal details, and final booking
        conditions will be provided once confirmed.
      </p>
      <Link className="underlined-link" href="/contact">
        Discuss your plans ↗
      </Link>
    </article>
  );
}
