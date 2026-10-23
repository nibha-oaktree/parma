import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { residences, photos, inquiryHref } from "@/lib/content";
import {
  PageHero,
  Button,
  Photo,
  ContactSection,
} from "@/components/site-sections";
export function generateStaticParams() {
  return residences.map((x) => ({ slug: x.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const h = residences.find((x) => x.slug === slug);
  return {
    title: h ? `${h.name} — Private Residence` : "Residence not found",
    description: h
      ? `${h.name} at PARMA: a private residence in a 25-acre Sierra Nevada foothills estate. Short-term and long-term rental inquiries welcome.`
      : undefined,
  };
}
export default async function House({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const h = residences.find((x) => x.slug === slug);
  if (!h) notFound();
  return (
    <>
      <PageHero
        eyebrow={`STAY / ${h.name.toUpperCase()}`}
        title={`${h.name}.\nYour own little world.`}
        intro={h.description}
        image={h.image}
      />
      <section className="section-pad">
        <div className="breadcrumb">
          <Link href="/stay">All residences</Link> / {h.name}
        </div>
        <div className="detail-layout">
          <div>
            <span className="eyebrow">A PRIVATE RESIDENCE AT PARMA</span>
            <h2>
              A slower way
              <br />
              to feel at home.
            </h2>
            <p>
              {h.description} Whether you’re coming for a short escape or
              looking for a longer change of scenery, share what you have in
              mind and the property team can discuss availability.
            </p>
            <p>
              Short-term and long-term rental inquiries are welcome. Multiple
              residences can be discussed for families, retreats, and private
              gatherings.
            </p>
            <div className="notice-box">
              This residence listing is a placeholder. Individual photographs,
              bedroom and bathroom counts, capacity, amenities, minimum stay,
              and pricing have not yet been supplied. No specifications or
              availability are implied.
            </div>
            <h3>Gallery moodboard</h3>
            <div className="detail-gallery">
              <Photo src={h.image} alt={`${h.name} atmosphere`} />
              <Photo src={photos.nature} alt="Nature atmosphere" />
            </div>
            <p className="fineprint">
              Temporary stock images only. Actual residence photography coming
              soon.
            </p>
          </div>
          <aside className="detail-sidebar">
            <span className="eyebrow">THE DETAILS</span>
            <dl>
              {[
                ["Bedrooms", h.bedrooms],
                ["Bathrooms", h.bathrooms],
                ["Guest capacity", h.capacity],
                ["Minimum stay", h.minimumStay],
                ["Pricing", h.price],
                ["Amenities", "To be confirmed"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="fineprint">
              {h.availability}. All arrangements are subject to confirmation.
            </p>
            <Button href={inquiryHref("Short-Term House Rental", h.name)}>
              Inquire about this house
            </Button>
            <Link
              className="underlined-link"
              href={inquiryHref("Long-Term House Rental", h.name)}
            >
              Ask about long-term living
            </Link>
          </aside>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
