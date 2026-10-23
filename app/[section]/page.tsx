import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, inquiryHref } from "@/lib/content";
import {
  PageHero,
  Button,
  ContactSection,
  Photo,
} from "@/components/site-sections";
import { Reveal } from "@/components/estate-ui";
import { InquiryForm } from "@/components/inquiry-form";
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const p = pages[section];
  return { title: p ? p.eyebrow : "Page not found", description: p?.intro };
}
export default async function Experience({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const p = pages[section];
  if (!p) notFound();
  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image={p.image}
      />
      <section className="section-pad">
        <Reveal className="feature-intro">
          <div>
            <span className="eyebrow">YOUR PARMA EXPERIENCE</span>
            <h2>
              {section === "camp-rv"
                ? "Camp under\nthe Sierra sky."
                : section === "wellness"
                  ? "Make room\nfor stillness."
                  : section === "gather"
                    ? "An occasion\nall your own."
                    : "Let curiosity\nlead the way."}
            </h2>
          </div>
          <div>
            <p>{p.intro}</p>
            <Button href={inquiryHref(p.interest)}>{p.cta}</Button>
          </div>
        </Reveal>
        <div className="feature-list">
          {p.items.map(([title, text], i) => (
            <Reveal key={title} className="feature-item">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                {title === "RV stays" && (
                  <Link
                    className="underlined-link"
                    href={inquiryHref("RV Stay / RV Hookup", "RV Site")}
                  >
                    Inquire about RV stays ↗
                  </Link>
                )}
                {title === "Artist residencies" && (
                  <Link
                    className="underlined-link"
                    href={inquiryHref("Artist Residency")}
                  >
                    Ask about a residency ↗
                  </Link>
                )}
                {title === "Mushroom cultivation" && (
                  <Link
                    className="underlined-link"
                    href={inquiryHref("Mushroom Cultivation Workshop")}
                  >
                    Inquire about cultivation ↗
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="fineprint">
          All activities, facilities, and access are subject to availability,
          applicable permits, safety requirements, and confirmation by the
          property team.
        </p>
      </section>
      {section === "gather" ? (
        <section className="section-pad event-form-section">
          <div>
            <span className="eyebrow">LET’S BRING IT TO LIFE</span>
            <h2>
              A gathering
              <br />
              to remember.
            </h2>
            <p>
              Tell us about your occasion, your people, and the atmosphere
              you’re imagining. We’ll begin with a conversation.
            </p>
            <Photo src={p.image} alt="Event atmosphere" />
          </div>
          <InquiryForm defaultInterest="Private Event" />
        </section>
      ) : (
        <section className="section-pad dark-section">
          <span className="eyebrow">A LITTLE SPACE CHANGES EVERYTHING</span>
          <h2>
            {section === "create"
              ? "Your next chapter\nstarts with an idea."
              : section === "camp-rv"
                ? "A quieter place\nto park or pitch."
                : "Take your time.\nFind your rhythm."}
          </h2>
          <p>
            Make the experience your own. Share your plans and explore what’s
            possible at PARMA.
          </p>
          <Button href={inquiryHref(p.interest)} light>
            {p.cta}
          </Button>
          {section === "camp-rv" && (
            <div style={{ marginTop: 18 }}>
              <Button
                href={inquiryHref("RV Stay / RV Hookup", "RV Site")}
                light
              >
                Inquire about RV stays
              </Button>
            </div>
          )}
        </section>
      )}
      <ContactSection />
    </>
  );
}
