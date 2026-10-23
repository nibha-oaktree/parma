import type { Metadata } from "next";
import { Gallery } from "@/components/estate-ui";
import { PageHero, ContactSection } from "@/components/site-sections";
import { photos } from "@/lib/content";
export const metadata: Metadata = {
  title: "Gallery — A Sense of PARMA",
  description:
    "Explore a visual moodboard for PARMA: nature, private residences, camping, wellness, events, and creative spaces. Estate photography coming soon.",
};
export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title={"A feeling.\nA place. A possibility."}
        intro="A glimpse of the atmosphere we’re creating. A visual moodboard while we prepare authentic photography of the estate."
        image={photos.water}
      />
      <section className="section-pad">
        <Gallery />
        <div className="video-placeholder">
          <span className="eyebrow">THE ESTATE IN MOTION</span>
          <p>
            Authentic property films coming soon. No estate video has been
            provided yet.
          </p>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
