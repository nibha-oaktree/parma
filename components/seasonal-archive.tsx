import { runtime } from "@/lib/cms-server";
import Link from "@/components/site-link";
import { SeasonalCover, Album, SeasonalImage } from "./seasonal-photos";
import "./seasons.css";

// The loopback review server owns the manifest and every image. No CMS publication.
export function seasonalReview() {
  return runtime().SEASONS_PREVIEW === "1";
}

export function WinterCover() {
  return (
    <>
      <SeasonalCover />
      <section className="winter-letter" id="winter-letter">
        <div>
          <span className="folio-note">December 2021 &nbsp; / &nbsp; From the archive</span>
          <h2>First tracks.</h2>
          <p>The snow lay smooth across the path. Then the dogs got out.</p>
          <Link className="editorial-link" href="/estate">Walk the estate</Link>
        </div>
        <SeasonalImage slot="water" />
      </section>
      <section className="winter-company">
        <SeasonalImage slot="kitchen" />
        <div>
          <span className="folio-note">Inside the house</span>
          <h2>Pull up a chair.</h2>
          <p>There’s a particular kind of company you find in a kitchen. You come in to help and end up staying for the conversation.</p>
          <Link href="/gather" className="editorial-link">Gather at PARMA</Link>
        </div>
        <SeasonalImage slot="friends" />
      </section>
    </>
  );
}

export function SeasonsGallery({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={standalone ? "folio folio-page" : "folio"} id="seasons" aria-labelledby="season-heading">
      <div className="folio-heading">
        <span className="folio-note">Life at PARMA &nbsp; / &nbsp; Photographic journal</span>
        {standalone ? <h1 id="season-heading">The Four Seasons of PARMA</h1> : <h2 id="season-heading">The Four Seasons of PARMA</h2>}
      </div>
      <Album />
      {standalone && <Link className="editorial-link" href="/">Return to PARMA</Link>}
    </section>
  );
}

export function SeasonalPlate({slot,caption}:{slot:Parameters<typeof SeasonalImage>[0]["slot"];caption:string}) {
  return <figure className="seasonal-plate">
    <SeasonalImage slot={slot} />
    <figcaption>{caption}</figcaption>
  </figure>;
}
