import type { Metadata } from "next";
import Link from "@/components/site-link";
import { gatheringYear } from "@/lib/story";
import { SiteImage } from "@/components/site-image";
import { notFound } from "next/navigation";
import { published } from "@/lib/cms-server";
import { photos, inquiryHref } from "@/lib/content";
import { PageHero, Button, ContactSection } from "@/components/site-sections";
export const dynamic = "force-dynamic";
async function event(slug: string) {
  return (await published("events")).find((x) => x.data.slug === slug)?.data;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const e = await event((await params).slug);
  return {
    title: e ? String(e.title) : "Event not found",
    description: e ? String(e.description).slice(0, 160) : undefined,
  };
}
export default async function Event({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const e = await event((await params).slug);
  if (!e) notFound();
  if (e.completed) {
    const year = gatheringYear(e);
    if (!year) notFound();
    return (
      <article className="estate-home">
        <section className="estate-width">
          <Link href="/story">← Story</Link>
          <h1>{String(e.title)}</h1>
          <p><time>{year}</time></p>
          {e.image && <SiteImage src={String(e.image)} alt="" />}
          <p style={{whiteSpace:"pre-line"}}>{String(e.description)}</p>
        </section>
      </article>
    );
  }
  return (
    <>
      <PageHero
        eyebrow={`GATHER / ${e.category}`}
        title={String(e.title)}
        intro={
          String(e.date) +
          (e.endDate ? ` — ${e.endDate}` : "") +
          (e.completed ? " · COMPLETED" : "")
        }
        image={String(e.image || photos.gathering)}
      />
      <section className="section-pad">
        <div className="detail-layout">
          <div>
            <Link className="underlined-link" href="/events">
              ← Community calendar
            </Link>
            <h2 style={{ marginTop: 35 }}>The gathering.</h2>
            <p style={{ whiteSpace: "pre-line" }}>{String(e.description)}</p>
          </div>
          <aside className="detail-sidebar">
            <span className="eyebrow">EVENT DETAILS</span>
            <dl>
              <div>
                <dt>Date</dt>
                <dd>{String(e.date)}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{String(e.category)}</dd>
              </div>
              {e.organizer && (
                <div>
                  <dt>Organizer</dt>
                  <dd>{String(e.organizer)}</dd>
                </div>
              )}
              {e.capacity !== "" && e.capacityVerified && (
                <div>
                  <dt>Verified attendance limit</dt>
                  <dd>{String(e.capacity)}</dd>
                </div>
              )}
            </dl>
            {!e.completed && e.registrationUrl ? (
              <a
                className="button"
                href={String(e.registrationUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register with organizer ↗
              </a>
            ) : (
              <Button href={inquiryHref("Private Event")}>
                Ask about this gathering
              </Button>
            )}
            <p className="fineprint">
              Participation is subject to organizer arrangements, availability,
              and applicable requirements. External registration is managed by
              the organizer.
            </p>
          </aside>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
