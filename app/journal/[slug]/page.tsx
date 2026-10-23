import type { Metadata } from "next";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { published } from "@/lib/cms-server";
import { PageHero, ContactSection } from "@/components/site-sections";
import { Markdown } from "@/components/public-cms";
import { photos } from "@/lib/content";
export const dynamic = "force-dynamic";
async function story(slug: string) {
  return (await published("journal")).find(
    (x) =>
      x.data.slug === slug &&
      String(x.data.date) <= new Date().toISOString().slice(0, 10),
  )?.data;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = await story((await params).slug);
  return {
    title: p ? String(p.seoTitle || p.title) : "Story not found",
    description: p ? String(p.seoDescription || p.excerpt) : undefined,
  };
}
export default async function Story({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = await story((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero
        eyebrow={`JOURNAL / ${p.category}`}
        title={String(p.title)}
        intro={String(p.excerpt)}
        image={String(p.image || photos.forest)}
      />
      <article className="journal-article">
        <div className="journal-meta">
          <Link href="/journal">← All stories</Link>
          <time dateTime={String(p.date)}>{String(p.date)}</time>
        </div>
        <Markdown text={String(p.body)} />
      </article>
      <ContactSection />
    </>
  );
}
