import type { Metadata } from "next";
import { VisitorLink } from "@/components/visitor-link";
import { runtime } from "@/lib/cms-server";
import { site } from "@/lib/content";
import "./land.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "The Estate",
  description: `Explore PARMA’s 25 acres of water, woodland, gardens and workshops in ${site.location}.`,
};

const facts = [["25", "acres"], ["5 acres", "of lake"], ["1 acre", "of koi pond"], ["5", "homes"]];
const places = [
  ["The koi pond", "One acre of quiet water."],
  ["The garden", "A large vegetable garden."],
  ["Sauna and steam", "An outdoor sauna, a steam room and a cold plunge."],
  ["The workshops", "Space for woodworking and welding."],
  ["Horseback riding", "Rides by arrangement."],
  ["Camping and RV", "Room for tents and RVs."],
];

function View({ file, alt }: { file: string; alt: string }) {
  const path = "/_review/estate/" + file;
  return (
    <img loading="lazy" alt={alt} src={path + "-1200.webp"}
      srcSet={`${path}-640.webp 640w, ${path}-1200.webp 1200w, ${path}-1920.webp 1920w`}
      sizes="(max-width: 720px) 86vw, (max-width: 1260px) 42vw, 520px" />
  );
}

export default function Estate() {
  const photos = runtime().SEASONS_PREVIEW === "1";
  return (
    <div className="estate-home land-page">
      <section className="estate-width land-opening">
        <h1>The Estate</h1>
        <p>Water, woodland, gardens and workshops on 25 acres.</p>
        <img src="/estate-media/DJI_0236-HDR-2400.jpg" width={2400} height={1798}
          alt="An aerial view of the lake, woodland and buildings at PARMA" fetchPriority="high" />
      </section>
      <div className="estate-wash">
        <dl className="estate-width estate-facts">
          {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <section className="estate-width land-places">
        <h2>On the land</h2>
        <article>
          <h3>The lake</h3>
          <p>Rain feeds the five-acre lake. Turtles, geese and ducks share the water.</p>
          {photos && (
            <div className="land-water">
              <View file="lake-wide" alt="The lake between wooded slopes under a blue sky" />
              <View file="lake-shore" alt="Trees and grass along the water’s edge" />
              <View file="lily-pads" alt="Lily pads beside the wooden dock" />
            </div>
          )}
        </article>
        <div className="land-grid">
          {places.map(([title, body]) => (
            <article key={title}><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
      </section>
      <section className="estate-width land-systems">
        <h2>Self-reliant by design</h2>
        {photos && (
          <div className="land-views">
            <View file="hills" alt="The wooded hills beyond the water" />
            <View file="driveway" alt="The concrete driveway curving between trees" />
          </div>
        )}
        <div className="land-grid">
          <article>
            <h3>Water</h3>
            <p>Three wells supply the estate. Filtering and softening rooms treat the water for all five homes and the rest of the property.</p>
          </article>
          <article>
            <h3>Backup power</h3>
            <p>A 100 kW generator provides backup power during storms and outages. It runs on propane.</p>
          </article>
          <article>
            <h3>Access</h3>
            <p>A quarter-mile concrete driveway makes access easier in winter and during the rains. Concrete roads run through the estate, with easy access to the highway.</p>
          </article>
        </div>
      </section>
      <div className="estate-wash">
        <div className="estate-width estate-hello">
          <h2>Next: the five sanctuaries</h2>
          <VisitorLink className="estate-action" href="/sanctuaries">See the sanctuaries</VisitorLink>
        </div>
      </div>
    </div>
  );
}
