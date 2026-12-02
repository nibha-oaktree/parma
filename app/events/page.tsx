import type { Metadata } from "next";
import { PageHero, ContactSection } from "@/components/site-sections";
import { EventsBrowser } from "@/components/events-browser";
import { published } from "@/lib/cms-server";
import { photos } from "@/lib/content";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Events & Retreats — Community Calendar",
  description:
    "Discover published retreats, creative workshops, community gatherings, and events at PARMA by Nibha.",
};
export default async function Events() {
  return (
    <>
      <PageHero
        eyebrow="EVENTS & RETREATS"
        title={"Come together.\nLeave a little changed."}
        intro="The community calendar. Retreats, workshops, and occasions for meaningful connection, announced as they take shape."
        image={photos.gathering}
      />
      <section className="section-pad">
        <EventsBrowser
          entries={await published("events")}
          today={new Date().toISOString().slice(0, 10)}
        />
      </section>
      <ContactSection />
    </>
  );
}
