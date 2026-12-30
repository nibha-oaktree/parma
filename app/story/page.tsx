import { reviewMode } from "@/lib/launch";
import type { Metadata } from "next";
import Link from "@/components/site-link";
import { SiteImage } from "@/components/site-image";
import { published, publishedOne } from "@/lib/cms-server";
import { creativeDefaults } from "@/lib/creative-content";
import { gatheringYear } from "@/lib/story";
import { littleBlackBookCategory } from "@/lib/cms-shared";
import "./story.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Story",
  description: "How the five-acre lake at PARMA came back with the rain, and the turtles, geese and ducks returned.",
};

export default async function Story() {
  const [home, events, posts] = await Promise.all([
    publishedOne("homepage", "home"), published("events"), published("journal"),
  ]);
  const note = home?.founderEnabled && (reviewMode() || home.ownerNoteApproved === true) && home.founderText !== creativeDefaults.founderText
    ? String(home.founderText || "").trim() : "";
  const paragraphs = note.split(/\r?\n\s*\r?\n/).map(line => line.trim()).filter(Boolean);
  const gatherings = events
    .filter(({ data }) => gatheringYear(data))
    .sort((a, b) => gatheringYear(b.data).localeCompare(gatheringYear(a.data)));
  const today = new Date().toISOString().slice(0, 10);
  const stories = posts
    .filter(({ data }) => data.title && data.slug && data.category !== littleBlackBookCategory && String(data.date) <= today)
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)));

  return (
    <div className="estate-home story-page">
      <section className="estate-width story-opening">
        <h1>It began with an empty lake</h1>
        <div className="story-lakes">
          <img src="/_review/story/lake-before-ai-clean.jpg" width={1200} height={900}
            alt="The empty lake bed, recreated" fetchPriority="high" />
          <figure>
            <img src="/_review/story/lake-after-real.jpg" width={1200} height={900}
              alt="Trees reflected in the water at PARMA" />
            <figcaption>The lake today.</figcaption>
          </figure>
        </div>
        <div className="story-copy">
          <p>When we got this land in 2020, the five-acre lake was completely dry.</p>
          <p>A story came with the land: that people in North San Juan once relied on this lake for their water.</p>
          <p>We found the holes where it was leaking. Peters Drilling filled them, neighbors helped, and we waited for the rain. The water came back. So did the turtles, the geese and the ducks.</p>
        </div>
      </section>
      {paragraphs.length > 0 && (
        <section className="estate-width story-section story-owner" aria-labelledby="owner-note">
          <h2 id="owner-note">Owner&apos;s note</h2>
          <div className="story-copy">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className={paragraph.endsWith("?") ? "story-question" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}
      {gatherings.length > 0 && (
        <section className="estate-width story-section">
          <h2>Past gatherings</h2>
          <div className="story-list">
            {gatherings.map(({ id, data }) => (
              <article key={id}>
                {data.image && <SiteImage src={String(data.image)} alt="" loading="lazy" />}
                <h3><Link href={"/events/" + data.slug}>{String(data.title)}</Link></h3>
                <time>{gatheringYear(data)}</time>
                {data.description && <p>{String(data.description)}</p>}
              </article>
            ))}
          </div>
        </section>
      )}
      {stories.length > 0 && (
        <section className="estate-width story-section">
          <h2>More stories</h2>
          <div className="story-list">
            {stories.map(({ id, data }) => (
              <article key={id}>
                {data.image && <SiteImage src={String(data.image)} alt="" loading="lazy" />}
                <h3><Link href={"/journal/" + data.slug}>{String(data.title)}</Link></h3>
                {data.excerpt && <p>{String(data.excerpt)}</p>}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
