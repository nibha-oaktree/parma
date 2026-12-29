import type { Metadata } from "next";
import { VisitorLink } from "@/components/visitor-link";
import { published } from "@/lib/cms-server";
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
  return (
    <div className="estate-home homes-page">
      <section className="estate-width homes-intro">
        <h1>Five homes</h1>
        <img
          src="/estate-media/DJI_0236-HDR-2400.jpg"
          alt="Aerial view of the lake, trees and buildings across PARMA"
          width={2400}
          height={1798}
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
