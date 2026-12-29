import { LakeFilm } from "@/components/lake-film";
import { VisitorLink } from "@/components/visitor-link";
import { publishedOne, runtime } from "@/lib/cms-server";
import { site } from "@/lib/content";

export const dynamic = "force-dynamic";

const facts = [["25", "acres"], ["5 acres", "of lake"], ["1 acre", "of koi pond"], ["5", "homes"]];
const aerial = "/estate-media/DJI_0236-HDR-2400.jpg";

const dryLakeLabel = "AI-generated image";
const reviewPhotos = "/_review/seasons";

function LandPhoto({ slot, alt }: { slot: string; alt: string }) {
  if (runtime().SEASONS_PREVIEW !== "1") return null;
  return (
    <img alt={alt} loading="lazy" src={`/_review/seasons/${slot}-1200.webp`}
      srcSet={`/_review/seasons/${slot}-640.webp 640w, /_review/seasons/${slot}-1200.webp 1200w`}
      sizes="(max-width: 900px) 90vw, 520px" />
  );
}

export default async function Home() {
  const settings = await publishedOne("settings", "site");
  const name = String(settings?.name || site.name);
  return (
    <div className="estate-home">
      <section className="estate-lead">
        {runtime().SEASONS_PREVIEW === "1" && <LakeFilm />}
        <div className="estate-width">
          <h1>25 acres, a lake that came back, and five homes in the Sierra foothills</h1>
          <p>{site.location}</p>
          <VisitorLink className="estate-action" href="/estate">See the estate</VisitorLink>
        </div>
      </section>
      <section className="estate-width estate-lake">
        {runtime().SEASONS_PREVIEW === "1" && (
          <div className="estate-comparison">
            <figure>
              <img alt={`${dryLakeLabel} of the lake when it was dry`}
                loading="lazy" src="/_review/lake/before.jpg"
                srcSet="/_review/lake/before-640.jpg 640w, /_review/lake/before.jpg 1200w"
                sizes="(max-width: 939px) 86vw, 550px" />
              <figcaption>{dryLakeLabel}</figcaption>
            </figure>
            <img
              alt="Evergreens reflected in the lake at PARMA"
              src={`${reviewPhotos}/estate-2200.webp`}
              srcSet={`${reviewPhotos}/estate-640.webp 640w, ${reviewPhotos}/estate-1200.webp 1200w, ${reviewPhotos}/estate-2200.webp 2200w`}
              sizes="(max-width: 939px) 86vw, 510px" width="2200" height="1650" loading="lazy"
            />
          </div>
        )}
        <div>
          <h2>It began with an empty lake</h2>
          <p>When we got this land in 2020, this lake was completely dry. We found the holes, filled them and waited for the rain. The water came back.</p>
          <VisitorLink className="estate-outline" href="/journal">Read the story</VisitorLink>
        </div>
      </section>
      <section className="estate-width estate-land">
        <h2>The land</h2>
        <img src={aerial} alt="An aerial view of the land and lake at PARMA" loading="lazy" />
      </section>
      <div className="estate-wash">
        <dl className="estate-width estate-facts">
          {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <section className="estate-explore">
        <div className="estate-width">
          <h2>Look around</h2>
          <div className="estate-pair">
            <article>
              <LandPhoto slot="house" alt="Snow beneath the trees beside a home at PARMA" />
              <h3>Five homes</h3>
              <VisitorLink className="estate-outline" href="/homes">See the homes</VisitorLink>
            </article>
            <article>
              <LandPhoto slot="spring" alt="Sunlight on a shallow stream between trees" />
              <h3>Things to do</h3>
              <VisitorLink className="estate-outline" href="/experiences">See experiences</VisitorLink>
            </article>
          </div>
        </div>
      </section>
      <section className="estate-wash">
        <div className="estate-width estate-hello">
          <h2>Curious about {name.split(" by ")[0]}?</h2>
          <VisitorLink className="estate-action" href="/contact">Get in touch</VisitorLink>
        </div>
      </section>
    </div>
  );
}
