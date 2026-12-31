import type { Metadata } from "next";
import { VisitorLink } from "@/components/visitor-link";
import { runtime } from "@/lib/cms-server";
import "./land.css";

const opening = "A private lake, sauna and steam, gardens and workshops on 25 acres of living forest, where the wild still comes to drink.";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "The Estate",
  description: opening,
};

const facts = [["25", "acres"], ["5 acres", "of lake"], ["1 acre", "of koi pond"], ["5", "homes"]];
const climb = [
  ["The foothills.", "Private land. Deep forest. The mountain road begins."],
  ["Downieville.", "An old Gold Rush town with its mountain soul intact."],
  ["Sierra City.", "A single street along Highway 49. Motorcycles, mountain air and the North Yuba River."],
  ["Sierra Buttes.", "A rough 4x4 track, steep metal stairs and endless views from the old fire lookout."],
];

const wildlife = [
  "Two resident bears",
  "Mountain lions",
  "Deer",
  "Foxes and coyotes",
  "Herons and kingfishers",
  "Peregrine falcons",
  "Turtles, geese and ducks",
  "Snakes, gophers and many skunks",
];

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
      sizes={file === "lake-wide" ? "(max-width: 1230px) 86vw, 1056px" : "(max-width: 720px) 86vw, (max-width: 1260px) 42vw, 520px"} />
  );
}

export default function Estate() {
  const photos = runtime().SEASONS_PREVIEW === "1";
  return (
    <div className="estate-home land-page">
      <section className="estate-width land-opening">
        <h1>The Estate</h1>
        <p>{opening}</p>
        <img src="/estate-media/DJI_0236-HDR-2400.jpg" width={2400} height={1798}
          alt="An aerial view of the lake, woodland and buildings at PARMA" fetchPriority="high" />
      </section>
      <div className="estate-wash">
        <dl className="estate-width estate-facts">
          {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <section className="estate-width land-flow">
        <h2>The water is all connected</h2>
        <p>Rain is caught high on the land. From there it moves downhill, above the ground and beneath it, through small streams, little waterfalls and ponds, into the lakes below. In time it joins the streams that feed the Yuba River.</p>
        {photos && <View file="lake-wide" alt="The lake between wooded slopes under a blue sky" />}
      </section>
      <section className="estate-wash land-wild">
        <div className="estate-width">
          <h2>Then the wild came back</h2>
          <p>We set out to bring back a lake. Much more came back with it. The turtles returned, and so did the butterflies, monarchs among them. Canada geese and wild ducks stop here as they migrate, and some very unusual ducks come to breed.</p>
          {photos && (
            <div className="land-shores">
              <View file="lake-shore" alt="Trees and grass along the water’s edge" />
              <View file="lily-pads" alt="Lily pads beside the wooden dock" />
            </div>
          )}
          <h3 id="wildlife">Who you might meet</h3>
          <ul aria-labelledby="wildlife" role="list">
            {wildlife.map(animal => <li key={animal}>{animal}</li>)}
          </ul>
          <aside aria-labelledby="coexistence">
            <h3 id="coexistence">Living alongside them</h3>
            <p>These animals live here. Watch from a distance and never feed them. Keep food and trash shut away, dogs on a leash, and children close, above all at dawn and dusk.</p>
          </aside>
        </div>
      </section>
      <section className="land-climb" aria-labelledby="wild-side">
        <div className="estate-width">
          <h2 id="wild-side">Enter the wild side</h2>
          <p className="climb-lead">The road only gets wilder from here.</p>
          <p>PARMA lies on private land inside Tahoe National Forest, in the Sierra foothills, Nevada City, California. Follow the mountain road into old Gold Rush country, through towns with grit and character, alongside the North Yuba River and towards jagged peaks where the road finally gives way to rock and steel.</p>
          <ol role="list">
            {climb.map(([place, detail]) => (
              <li key={place}>
                <h3>{place}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <p className="climb-close">Dangerously beautiful.</p>
          <p className="climb-note">Snow can close the high roads. Check conditions with Tahoe National Forest before you go.</p>
        </div>
      </section>
      <section className="estate-width land-places">
        <h2>On the land</h2>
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
            <img src="/_review/estate/driveway-gates-clean.jpg" width={1472} height={828}
              loading="lazy" alt="The concrete driveway passing through open iron gates and curving up into the trees" />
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
