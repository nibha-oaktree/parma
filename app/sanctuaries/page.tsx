import type { Metadata } from "next";
import { VisitorLink } from "@/components/visitor-link";
import { published } from "@/lib/cms-server";
import { site } from "@/lib/content";
import { homeSummary } from "@/lib/residence-summary";
import { homes } from "@/lib/visitor-pages";
import "./homes.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Five sanctuaries",
  description: `Five sanctuaries in ${site.location}.`,
};

export default async function Homes() {
  const records = new Map((await published("residences")).map(({ id, data }) => [id, data]));
  return (
    <div className="estate-home homes-page">
      <section className="estate-width homes-intro">
        <h1>Five sanctuaries</h1>
        <img
          src="/_review/seasons/estate-2200.webp"
          srcSet="/_review/seasons/estate-640.webp 640w, /_review/seasons/estate-1200.webp 1200w, /_review/seasons/estate-2200.webp 2200w"
          sizes="(max-width: 1200px) 90vw, 1100px"
          alt="Evergreens reflected in the lake at PARMA"
          width={2200}
          height={1650}
          fetchPriority="high"
        />
      </section>
      <div className="estate-width homes-list">
        {homes.map(home => {
          const record = records.get(home.id);
          if (!record) return null;
          const { name, fact } = homeSummary(home, record);
          return (
            <section key={home.id} id={home.anchor} tabIndex={-1} aria-labelledby={home.anchor + "-title"}>
              <h2 id={home.anchor + "-title"}>
                <a href={"#" + home.anchor}>{name}</a>
              </h2>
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
