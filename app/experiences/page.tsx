import { published } from "@/lib/cms-server";
import { site } from "@/lib/content";
import { publicExperiences } from "@/lib/experience-list";
import { NearbyGuide } from "./nearby-guide";
import "./experiences.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Experiences",
  description: `Experiences, river access, seasonal walks and local events in ${site.location}.`,
};

export default async function Experiences() {
  const sections = publicExperiences(await published("facilities"));
  return (
    <div className="estate-home experiences-page">
      <section className="estate-width experience-intro">
        <h1>Experiences</h1>
        <p>Things to do on the land, and days out with local friends. Everything is by arrangement.</p>
        <figure>
          <img
            src="/illustrations/1640777.jpg"
            width={1050}
            height={700}
            fetchPriority="high"
            alt="A bowl of garden vegetables with carrots, tomatoes and herbs on a kitchen table"
          />
          <figcaption>Stock photo</figcaption>
        </figure>
      </section>
      <div className="experience-groups">
        <div className="estate-width experience-columns">
          {sections.map(({ title, items }) => (
            <section key={title}>
              <h2>{title}</h2>
              <ul>
                {items.map(item => <li key={item.id}>{item.label}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <NearbyGuide />
    </div>
  );
}
