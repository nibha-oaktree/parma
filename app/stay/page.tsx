import { publishedOne } from "@/lib/cms-server";
import { seasonalReview, SeasonalPlate } from "@/components/seasonal-archive";
import Link from "@/components/site-link";
import type { Metadata } from "next";
import { photos, inquiryHref } from "@/lib/content";
import {
  PageHero,
  ResidenceCards,
  ContactSection,
} from "@/components/site-sections";
import { Reveal } from "@/components/estate-ui";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = {
  title: "Stay — Five Private Residences",
  description:
    "Explore five private residences at PARMA by Nibha near Nevada City. Inquire about vacation rentals, long-term living, group accommodation, and exclusive estate stays.",
};
const types = [
  [
    "Short-term stays",
    "Weekend escapes, vacations, and peaceful nature retreats.",
    "Short-Term House Rental",
  ],
  [
    "Long-term living",
    "Extended stays with nature, privacy, and creative inspiration.",
    "Long-Term House Rental",
  ],
  [
    "Bring your people",
    "Multiple residences for families, retreat groups, and private gatherings.",
    "Entire Estate Rental",
  ],
  [
    "Make it all yours",
    "Inquire about multiple houses or renting the entire estate.",
    "Entire Estate Rental",
  ],
];
export default async function Stay() {
  const openForStays = (await publishedOne("settings", "site"))?.stayStatus === "Open";
  return (
    <>
      <PageHero
        eyebrow="STAY"
        title={"Settle into\nsomething different."}
        intro="Five private residences. A weekend, a season, or a gathering of your favorite people. Find your own rhythm at PARMA by Nibha."
        image={seasonalReview() ? "/_review/seasons/house-1200.webp" : photos.cabin}
        imageAlt={seasonalReview() ? "Snow around a house and a spreading tree, from the estate archive" : undefined}
      />
      <section className="section-pad">
        <Reveal>
          <span className="eyebrow">
            FIVE RESIDENCES. ONE EXTRAORDINARY SETTING.
          </span>
          <h2>A place of your own.</h2>
          {openForStays ? <p>
            House names, photographs, specifications, and rates are awaiting
            confirmation. Each residence below is clearly numbered until the
            full details are available.
          </p> : <p>PARMA is not taking stays at the moment. Explore the five houses and get in touch with any questions.</p>}
        </Reveal>
        {seasonalReview() && <SeasonalPlate slot="kitchen" caption="An evening in the kitchen. From the private archive." />}
        <ResidenceCards />
        <div className="camp-stay-callout">
          <div>
            <span className="eyebrow">A LITTLE CLOSER TO THE WILD</span>
            <h3>Prefer a canvas roof or a home on wheels?</h3>
            <p>{openForStays ? "Tent camping and RV hookups are part of the PARMA by Nibha experience." : "Read about the camping areas and the land around them."}</p>
          </div>
          <Link className="button" href="/camp-rv">
            Explore camp & RV ↗
          </Link>
        </div>
      </section>
      {openForStays && <section className="section-pad dark-section">
        <div className="stay-types">
          {types.map(([title, text, interest], i) => (
            <Reveal key={title}>
              <span className="eyebrow">0{i + 1} / WAYS TO STAY</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link className="underlined-link" href={inquiryHref(interest)}>
                Start a conversation <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>}
      <ContactSection />
    </>
  );
}
