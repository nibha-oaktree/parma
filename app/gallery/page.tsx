import { seasonalReview, SeasonsGallery } from "@/components/seasonal-archive";
import { ManagedGallery } from "@/components/public-cms";
import type { Metadata } from "next";
import { Gallery } from "@/components/estate-ui";
import { PageHero, ContactSection } from "@/components/site-sections";
import { photos } from "@/lib/content";
export const metadata: Metadata = {
  title: "Gallery — A Sense of PARMA by Nibha",
  description:
    "Explore a visual moodboard for PARMA by Nibha: nature, private residences, camping, wellness, events, and creative spaces. Estate photography coming soon.",
};
export default async function GalleryPage() {
  if (seasonalReview()) return <><SeasonsGallery standalone /><ContactSection /></>;
  const media = await ManagedGallery();
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title={"A feeling.\nA place. A possibility."}
        intro={
          media.length
            ? "Photographs and films from life at PARMA by Nibha, selected by the estate team."
            : "Estate photography and films are forthcoming. This space will hold the real textures, people, and quiet moments of PARMA by Nibha."
        }
        image={photos.water}
      />
      <section className="section-pad">
        <Gallery media={media} />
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
