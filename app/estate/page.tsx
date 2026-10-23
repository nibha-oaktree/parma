import type { Metadata } from "next";
import { estateFeatures, photos } from "@/lib/content";
import { PageHero, ContactSection } from "@/components/site-sections";
import { Map, Reveal } from "@/components/estate-ui";
export const metadata: Metadata = {
  title: "The Estate",
  description:
    "Explore 25 private acres near Nevada City: five residences, a five-acre lake, a koi pond, wellness facilities, and creative gathering spaces.",
};
export default function Estate() {
  return (
    <>
      <PageHero
        eyebrow="THE ESTATE"
        title={"25 acres.\nA world of your own."}
        intro="A private nature estate in the Sierra Nevada foothills. A landscape for living, making, gathering, and simply being."
        image={photos.forest}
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
            Five private residences, a five-acre lake, immersive wellness
            experiences, creative workshops, camping, RV stays, and
            extraordinary gathering spaces. Discover the many sides of PARMA.
          </p>
        </Reveal>
        <div className="feature-list">
          {estateFeatures.map(([title, text], i) => (
            <Reveal key={title} className="feature-item">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section-pad dark-section">
        <span className="eyebrow">GET A FEEL FOR THE POSSIBILITIES</span>
        <h2>A place to explore.</h2>
        <p>
          Select a point to discover the estate. This conceptual illustration
          does not represent the actual property layout.
        </p>
        <Map />
      </section>
      <ContactSection />
    </>
  );
}
