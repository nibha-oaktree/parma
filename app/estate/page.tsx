import { seasonalReview, SeasonalPlate } from "@/components/seasonal-archive";
import { publishedOne, runtime } from "@/lib/cms-server";
import { creativeDefaults } from "@/lib/creative-content";
import { PhilosophySection, HealingSection } from "@/components/creative-sections";
import { GardenEntry } from "@/components/visit-guide";
import { FacilityCollection } from "@/components/public-cms";
import type { Metadata } from "next";
import { photos } from "@/lib/content";
import { PageHero, ContactSection } from "@/components/site-sections";
import { Map, Reveal } from "@/components/estate-ui";
import { EstateFieldGuide } from "./estate-field-guide";
export const metadata: Metadata = {
  title: "The Estate",
  description:
    "Explore 25 private acres near Nevada City: five residences, a five-acre lake, a koi pond, wellness facilities, and creative gathering spaces.",
};
export default async function Estate() {
  const narrative = { ...creativeDefaults, ...((await publishedOne("homepage", "home")) || {}) };
  return (
    <>
      <PageHero
        eyebrow="THE ESTATE"
        title={"25 acres.\nA world of your own."}
        intro="A private nature estate in the Sierra Nevada foothills. A landscape for living, making, gathering, and simply being."
        image={seasonalReview() ? "/_review/seasons/estate-1200.webp" : photos.forest}
        imageAlt={seasonalReview() ? "Evergreens reflected in the lake on a still morning" : undefined}
      />
      <section className="section-pad">
        <Reveal className="feature-intro">
          <div>
            <span className="eyebrow">THE LAND & EVERYTHING WITHIN IT</span>
            <h2>
              More room.
              <br />
              More possibility.
            </h2>
          </div>
          <p>
            Five private residences, a five-acre lake, wellness
            experiences, creative workshops, camping, RV stays, and
            spaces to gather and create. Existing facilities, access, and any proposed experiences are confirmed individually.
          </p>
        </Reveal>
        {seasonalReview() && <SeasonalPlate slot="water" caption="December at the water’s edge." />}
        <GardenEntry />
        <FacilityCollection />
        <p className="fineprint">
          25 private acres, five residences, concrete roads throughout the
          property, and 24-hour backup generator capability during outages.
        </p>
      </section>
      {runtime().ESTATE_MAP_PREVIEW === "1" ? (
        <EstateFieldGuide imageSrc="/_review/estate-field-journal.jpg" />
      ) : (
        <section className="section-pad dark-section">
          <span className="eyebrow">GET A FEEL FOR THE POSSIBILITIES</span>
          <h2>A place to explore.</h2>
          <p>
            Select a point to discover the estate. This conceptual illustration
            does not represent the actual property layout.
          </p>
          <Map />
        </section>
      )}
      <PhilosophySection data={narrative} />
      <HealingSection data={narrative} />
      <ContactSection />
    </>
  );
}
