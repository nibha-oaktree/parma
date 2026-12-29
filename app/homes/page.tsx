import type { Metadata } from "next";
import { VisitorLink } from "@/components/visitor-link";
import { published, runtime } from "@/lib/cms-server";
import { site } from "@/lib/content";
import { homeSummary } from "@/lib/residence-summary";
import { homes } from "@/lib/visitor-pages";
import "./homes.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Five homes",
  description: `Five homes in ${site.location}.`,
};

export default async function Homes() {
  const records = new Map((await published("residences")).map(({ id, data }) => [id, data]));
  const review = runtime().SEASONS_PREVIEW === "1";
  return (
    <div className="estate-home homes-page">
      <section className="estate-width homes-intro">
        <h1>Five homes</h1>
        {review ? (
          <img
            src="/_review/seasons/house-1200.webp"
            srcSet="/_review/seasons/house-640.webp 640w, /_review/seasons/house-1200.webp 1200w, /_review/seasons/house-2200.webp 2200w"
            sizes="(max-width: 1228px) 86vw, 1056px" fetchPriority="high"
            alt="Snow under the trees beside one of the homes at PARMA"
          />
        ) : (
          <img src="/estate-media/DJI_0236-HDR-2400.jpg" alt="PARMA from above" />
        )}
      </section>
      <div className="estate-width homes-list">
        {homes.map(home => {
          const record = records.get(home.id);
          if (!record) return null;
          const { name, fact } = homeSummary(home, record);
          return (
            <section key={home.id} id={home.anchor} aria-labelledby={home.anchor + "-title"}>
              <h2 id={home.anchor + "-title"}>{name}</h2>
              <p>{fact}</p>
            </section>
          );
        })}
      </div>
      <div className="estate-wash">
        <div className="estate-width estate-hello">
          <VisitorLink href="/contact" className="estate-action">Get in touch</VisitorLink>
        </div>
      </div>
    </div>
  );
}
