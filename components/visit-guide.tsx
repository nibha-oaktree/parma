import { published, publishedOne } from "@/lib/cms-server";
import { inquiryHref } from "@/lib/content";
import { isStock } from "@/lib/cms-shared";
import { collections, illustrations, offerings } from "@/lib/offerings";
import { seasonalReview } from "./seasonal-archive";
import { SiteImage } from "./site-image";
import Link from "./site-link";
import "./visit-guide.css";

type Guide = "services" | "experiences";

async function entries() {
  const rows = await published("facilities");
  return rows.flatMap(({ id, data }) => {
    const entry = offerings.find(x => x.id === id);
    if (!entry) return [];
    return [{
      ...entry, name: String(data.name), description: String(data.description),
      image: String(data.image || ""), group: String(data.group),
      order: data.position === "" || data.position == null
        ? (offerings.indexOf(entry) + 1) * 10 : Number(data.position),
    }];
  }).sort((a, b) => a.order - b.order);
}

type Item = Awaited<ReturnType<typeof entries>>[number];

const links: Record<string, string> = {
  "visit-wood": "/create", "visit-metal": "/create",
  "visit-sound": "/services#visit-sound-bath",
  "visit-activities": "/activities", "visit-region": "/around-parma",
};

function Photograph({ item }: {item: Item}) {
  const [, alt] = illustrations[item.id] || [];
  if (!item.image) return null;
  const stock = isStock(item.image);
  return <figure>
    <SiteImage src={item.image} alt={stock ? alt || "Illustrative photograph" : item.name} loading="lazy" />
    {stock && <figcaption>Illustrative photograph</figcaption>}
  </figure>;
}

function Offering({item, items, openForStays}: {item: Item; items: Item[]; openForStays: boolean}) {
  const available = (slug: string) => items.some(row => row.id === slug);
  const showDescription = openForStays || !["services", "sierra"].includes(item.group);
  return <article id={item.id} className="visit-entry">
    <Photograph item={item}/>
    <h3>{item.name}</h3>
    {showDescription && <p>{item.description}</p>}
    <div className="visit-actions">
      {item.group !== "independent" &&
        <Link className="visit-ask" aria-label={`Ask about this · ${item.name}`} href={inquiryHref(item.interest)}>Ask about this</Link>}
      {item.id === "visit-table" && <>
        {available("visit-garden") && <Link href="#visit-garden">The garden</Link>}
        {available("visit-chef") && <Link href="/services#visit-chef">Private chef</Link>}
      </>}
      {links[item.id] && (item.id !== "visit-sound" || available("visit-sound-bath")) &&
        <Link href={links[item.id]}>{item.group === "independent" ? "Open the guide" : item.id === "visit-sound" ? "Sound bath in Services" : "Visit Create"}</Link>}
    </div>
  </article>;
}

export async function VisitGuide({page}: {page: Guide}) {
  const services = page === "services";
  const openForStays = (await publishedOne("settings", "site"))?.stayStatus === "Open";
  const items = await entries();
  const sections = collections.filter(c => (c.id === "services") === services)
    .map(c => ({
      ...c,
      rows: items.filter(x => x.group === c.id || (x.id === "cultivation" && x.group === "create" && c.id === "making")),
    })).filter(c => c.rows.length > 0);
  return <div className="visit-guide">
    <header className="visit-opening">
      <span className="creative-kicker">PARMA by Nibha / Sierra Nevada foothills</span>
      <h1>{services ? "Services" : "Experiences"}</h1>
      {!openForStays && <p>Not open for stays at the moment. <Link href="/contact">Get in touch to hear more.</Link></p>}
      <p>{openForStays ? services ? collections[0].intro : "Stay close to the lake, learn a craft or let a local friend lead you into the mountains. We arrange guided experiences on request." : services ? "Around the table, in the garden and in the studio, meet the ideas behind PARMA." : "Follow a thread from the lake to the workshops and out into the Sierra."}</p>
      {!services && <nav aria-label="Explore experiences">{sections.map(c => <Link key={c.id} href={"#"+c.id}>{c.title}</Link>)}</nav>}
    </header>
    {sections.map(c => {
      const rows = c.rows;
      if (!rows.length) return null;
      return <section key={c.id} id={c.id} className="visit-section">
        {!services && <header><h2>{!openForStays && c.id === "sierra" ? "Out in the Sierra" : c.title}</h2>
          {(openForStays || c.id === "independent") && <p>{c.intro}</p>}
          {c.id === "on-estate" && <Link className="editorial-link" href="/restore">Explore Restore</Link>}
        </header>}
        <div className="visit-grid">{rows.map(item => <Offering openForStays={openForStays} key={item.id} item={item} items={items}/>)}</div>
      </section>;
    })}
    <div className="visit-end"><small>Some photographs are illustrative.</small>
      <Link className="editorial-link" href={services ? "/experiences" : "/services"}>{services ? "Explore experiences" : "Browse services"}</Link>
    </div>
  </div>;
}

export async function VisitBand({page}: {page: Guide}) {
  const services = page === "services";
  const picks = services ? ["chef","catering","massage","yoga"] : ["heat","cheese","rafting","crystal"];
  const items = (await entries()).filter(item => picks.includes(item.id.slice(6)) && (item.group === "services") === services);
  if (!items.length) return null;
  return <section className={"visit-band " + page}>
    <div><span className="creative-kicker">{services ? "At PARMA" : "On the land & beyond"}</span>
      <h2>{services ? "Services" : "Experiences"}</h2>
      <Link className="editorial-link" href={"/"+page}>Explore {page}</Link>
    </div>
    <div>{items.map(item => <Link key={item.id} href={`/${page}#${item.id}`}>{item.name}<span aria-hidden>↗</span></Link>)}</div>
  </section>;
}

export async function GardenEntry() {
  const garden = (await entries()).find(item => item.id === "visit-garden");
  if (!garden) return null;
  return <aside className="visit-garden">
    {garden.image ? <Photograph item={garden}/> : seasonalReview() && <SiteImage src="/_review/seasons/spring-1200.webp" alt="A stream among stones at PARMA in spring" loading="lazy"/>}
    <div><h2>{garden.name}</h2><p>{garden.description}</p>
    <Link className="editorial-link" href="/experiences#visit-garden">Explore garden visits</Link></div>
  </aside>;
}
