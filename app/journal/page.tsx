import type { Metadata } from "next";
import Link from "@/components/site-link";
import { PageHero, ContactSection } from "@/components/site-sections";
import { SiteImage } from "@/components/site-image";
import { published } from "@/lib/cms-server";
import { photos } from "@/lib/content";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Journal — Field Notes",
  description:
    "Stories, creative projects, artist features, retreat announcements, and life at PARMA by Nibha.",
};
export default async function Journal() {
  const posts = (await published("journal"))
    .filter((x) => String(x.data.date) <= new Date().toISOString().slice(0, 10))
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)));
  return (
    <>
      <PageHero
        eyebrow="JOURNAL"
        title={"Thoughts from\nan unfinished place."}
        intro="Art, architecture, permaculture, conscious living, wellbeing, and independent thought. Field notes from an evolving world."
        image={photos.forest}
      />
      <section className="section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FROM THE SANCTUARY</span>
            <h2>Notes from PARMA by Nibha.</h2>
          </div>
          <p>Conversations worth continuing.</p>
        </div>
        <div className="journal-topics" aria-label="Editorial themes">{["Art & creativity", "Architecture & design", "Permaculture", "Healing & wellbeing", "Environmental regeneration", "Independent thinking", "Conversations"].map(topic=><span key={topic}>{topic}</span>)}</div>
        {posts.length ? (
          <div className="journal-grid">
            {posts.map(({ id, data }) => (
              <article key={id}>
                {data.image && (
                  <Link href={`/journal/${data.slug}`}>
                    <SiteImage
                      src={String(data.image)}
                      alt={String(data.title)}
                      loading="lazy"
                    />
                  </Link>
                )}
                <span className="eyebrow">
                  {String(data.category)} ·{" "}
                  <time dateTime={String(data.date)}>{String(data.date)}</time>
                </span>
                <h3>
                  <Link href={`/journal/${data.slug}`}>
                    {String(data.title)}
                  </Link>
                </h3>
                <p>{String(data.excerpt)}</p>
                <Link
                  className="underlined-link"
                  href={`/journal/${data.slug}`}
                >
                  Read the story ↗
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="public-empty">
            <span className="eyebrow">
              THE FIRST PAGE IS STILL BEING WRITTEN
            </span>
            <h3>There’s a story taking shape.</h3>
            <p>
              No journal stories have been published yet. Come back for creative
              projects, community voices, and news from the estate.
            </p>
            <Link className="underlined-link" href="/create">
              Explore the creative sanctuary ↗
            </Link>
          </div>
        )}
      </section>
      <ContactSection />
    </>
  );
}
