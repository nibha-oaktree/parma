import { CommunityOpening, CommunityStory, CommunityInvitation } from "@/components/living-community";
import { hasFounderStory } from "@/lib/founder-story";
import { publishedOne } from "@/lib/cms-server";
import { creativeDefaults } from "@/lib/creative-content";
import { ConceptSection, WellnessVision } from "@/components/creative-sections";
import { publicResidences } from "@/lib/public-content";
import { FacilityConditions, FacilityCollection, EventCalendar } from "@/components/public-cms";
import { permanentRedirect } from "next/navigation";
import Link from "@/components/site-link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, inquiryHref } from "@/lib/content";
import {
  PageHero,
  Button,
  ContactSection,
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
  if (section === "wellness") permanentRedirect("/restore");
  const p = pages[section];
  if (!p) notFound();
  const settings = await publishedOne("settings", "site");
  const openForStays = settings?.stayStatus === "Open";
  const narrative = { ...creativeDefaults, ...((await publishedOne("homepage", "home")) || {}) };
  const community = section === "create" || section === "gather" ? section : null;
  const founder = hasFounderStory(narrative);
  return (
    <>
      {community ? (
        <>
          <CommunityOpening chapter={community} />
          <CommunityStory chapter={community} founder={founder} />
        </>
      ) : <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={!openForStays && section === "camp-rv" ? "A look at the land beneath the Sierra sky. PARMA is not taking stays at the moment." : p.intro}
        image={p.image}
      />}
      <section className="section-pad" id={community ? "spaces" : undefined}>
        <Reveal className="feature-intro">
          <div>
            <span className="eyebrow">{community ? "Spaces & possibilities" : "YOUR PARMA by Nibha EXPERIENCE"}</span>
            <h2>
              {community ? p.title : section === "camp-rv"
                ? "Camp under\nthe Sierra sky."
                : section === "restore"
                  ? "Make room\nfor stillness."
                  : section === "gather"
                    ? "An occasion\nall your own."
                    : "Let curiosity\nlead the way."}
            </h2>
          </div>
          <div>
            <p>{p.intro}</p>
            <Button href={inquiryHref(p.interest)}>{openForStays ? p.cta : "Get in touch"}</Button>
          </div>
        </Reveal>
        <FacilityCollection group={section} />
        <div className="feature-list">
          {p.items
            .filter(
              ([title]) =>
                !(
                  {
                    restore: /^(Sauna|Steam|Cold plunge)$/,
                    create:
                      /^(Woodworking|Welding & fabrication|Mushroom cultivation)$/,
                    gather: /^Indoor gatherings$/,
                    "camp-rv": /^(Tent camping|RV stays)$/,
                  } as Record<string, RegExp>
                )[section]?.test(title),
            )
            .map(([title, text]) => (
              <Reveal key={title} className="feature-item">
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {openForStays && title === "RV stays" && (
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
        <FacilityConditions />
      </section>
      {section === "restore" && <WellnessVision data={narrative} />}
      {section === "create" && <ConceptSection data={narrative} />}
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

          </div>
          <InquiryForm
            openForStays={openForStays}
            publicContact={{ email: String(settings?.email || ""), phone: String(settings?.phone || "") }}
            defaultInterest="Private Event"
            houses={(await publicResidences()).map((h) => h.name)}
          />
        </section>
      ) : section !== "create" && (
        <section className="section-pad dark-section">
          <span className="eyebrow">A LITTLE SPACE CHANGES EVERYTHING</span>
          <h2>
            {section === "camp-rv"
                ? "A quieter place\nto park or pitch."
                : "Take your time.\nFind your rhythm."}
          </h2>
          <p>
            Make the experience your own. Share your plans and explore what’s
            possible at PARMA by Nibha.
          </p>
          <Button href={inquiryHref(p.interest)} light>
            {openForStays ? p.cta : "Get in touch"}
          </Button>
          {openForStays && section === "camp-rv" && (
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
      {section === "gather" && <EventCalendar />}
      {community ? <CommunityInvitation founder={founder} /> : <ContactSection />}
    </>
  );
}
