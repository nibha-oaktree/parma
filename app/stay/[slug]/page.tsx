import Link from "@/components/site-link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publishedOne } from "@/lib/cms-server";
import { publicResidences } from "@/lib/public-content";
import { inquiryHref } from "@/lib/content";
import { isStock } from "@/lib/cms-shared";
import {
  PageHero,
  Button,
  Photo,
  ContactSection,
} from "@/components/site-sections";
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const h = (await publicResidences()).find((x) => x.slug === slug);
  return {
    title: h ? `${h.name} — Private Residence` : "Residence not found",
    description: h?.description,
  };
}
export default async function House({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const h = (await publicResidences()).find((x) => x.slug === slug);
  if (!h) notFound();
  const openForStays = (await publishedOne("settings", "site"))?.stayStatus === "Open";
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
            <span className="eyebrow">A PRIVATE RESIDENCE AT PARMA by Nibha</span>
            <h2>
              A slower way
              <br />
              to feel at home.
            </h2>
            <p>{h.description}</p>
            {openForStays && <p>
              {h.availability || "Availability is confirmed individually."}{" "}
              Multiple residences can be discussed for families, retreats, and
              private gatherings.
            </p>}
            <h3>Amenities</h3>
            <p style={{ whiteSpace: "pre-line" }}>{h.amenities}</p>
            {[h.bedrooms, h.bathrooms, h.capacity].includes(
              "To be confirmed",
            ) && (
              <div className="notice-box">
                Some residence specifications are awaiting confirmation. Please
                ask the property team for details before making plans.
              </div>
            )}
            <h3>Gallery</h3>
            <div className="detail-gallery">
              {(h.gallery.length ? h.gallery : [h.image]).map((src, i) => (
                <Photo
                  key={i}
                  src={src}
                  alt={`${h.name} photograph ${i + 1}`}
                />
              ))}
            </div>
            {isStock(h.image) && (
              <p className="fineprint">
                Temporary stock images only. Actual residence photography coming
                soon.
              </p>
            )}
          </div>
          <aside className="detail-sidebar">
            <span className="eyebrow">THE DETAILS</span>
            <dl>
              {[
                ["Bedrooms", h.bedrooms],
                ["Bathrooms", h.bathrooms],
                ["Guest capacity", h.capacity],
                ...(openForStays ? [["Minimum stay", h.minimumStay], ["Pricing", h.price]] : []),
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="fineprint">
              {openForStays ? h.availability + ". All arrangements are subject to confirmation." : "PARMA is not taking stays at the moment."}
            </p>
            <Button
              href={inquiryHref(
                h.shortTerm
                  ? "Short-Term House Rental"
                  : h.longTerm
                    ? "Long-Term House Rental"
                    : "General Inquiry",
                h.name,
              )}
            >
              {openForStays ? "Inquire about this house" : "Ask about this house"}
            </Button>
            {openForStays && h.longTerm && (
              <Link
                className="underlined-link"
                href={inquiryHref("Long-Term House Rental", h.name)}
              >
                Ask about long-term living
              </Link>
            )}
          </aside>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
