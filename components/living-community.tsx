import { seasonalReview, SeasonalPlate } from "@/components/seasonal-archive";
import Link from "@/components/site-link";
import { SiteImage } from "@/components/site-image";
import { publicMedia, runtime } from "@/lib/cms-server";
import { inquiryHref } from "@/lib/content";
import "./living-community.css";

type Chapter = "create" | "gather";

// An original line study. Both plates use the same ink, with a different rhythm.
function LineStudy({ chapter }: { chapter: Chapter }) {
  const gather = chapter === "gather";
  return (
    <svg className="community-plate" aria-hidden="true" viewBox="-250 -250 500 500" fill="none" stroke="currentColor">
      <circle r="214" strokeWidth=".65" opacity=".58" />
      <circle r="204" strokeWidth=".7" strokeDasharray="1 5" />
      {Array.from({ length: gather ? 48 : 38 }, (_, i) => (
        <ellipse key={i} rx={gather ? 183 : 176} ry={gather ? 68 : 96}
          cx={gather ? 0 : 17} cy={gather ? 0 : -24}
          transform={`rotate(${i * (gather ? 3.75 : 9.474)})`}
          strokeWidth=".85" opacity=".8" />
      ))}
      <circle r="34" strokeWidth=".7" />
      <circle r="4" fill="currentColor" />
      <path d="M0 -229V-197M0 197V229M-229 0H-197M197 0H229" />
    </svg>
  );
}

export function CommunityOpening({ chapter }: { chapter: Chapter }) {
  const create = chapter === "create";
  return (
    <header className={`community-opening community-${chapter}`}>
      <div className="community-lead">
        <p className="community-label">{create ? "Create" : "Gather"} &nbsp; / &nbsp; The living community of PARMA</p>
        <h1>{create ? <>For the Hearts<br />That <em>Dare</em></> : <>Music Beyond<br /><em>Borders</em></>}</h1>
        <p>{create
          ? "Bring the sketch you nearly threw away. The question that makes the room go quiet. The idea you can’t quite explain until you’ve made it with your hands."
          : "A DJ finds a rhythm. Someone moves. A stranger answers with a step of their own. For a few minutes, everyone in the room is making the music."}</p>
      </div>
      <LineStudy chapter={chapter} />
      <nav className="community-index" aria-label={create ? "Explore Create" : "Explore Gather"}>
        <a href={create ? "#collective" : "#music"}>{create ? "The Creative Collective" : "Music & memory"}</a>
        <a href={create ? "#spaces" : "#archives"}>{create ? "Creative spaces" : "The PARMA Archives"}</a>
        <a href={create ? "/gather" : "#spaces"}>{create ? "Gather at PARMA" : "Plan a gathering"}</a>
        <a href="#join-hands">Let’s Join Hands</a>
      </nav>
    </header>
  );
}

const placements = ["Festival photographs", "International artists", "Live performances", "Dance & celebration", "Community gatherings", "Short films"];

async function Archives() {
  const review = runtime().COMMUNITY_PREVIEW === "1";
  const images = (await publicMedia("COMMUNITY", "PARMA Archives", "image"))
    .filter(item => item.id && item.featured && String(item.alt || "").trim()).slice(0, 6);
  return (
    <section id="archives" className="community-archives" aria-labelledby="archive-title">
      <p className="community-label">{review ? "Private review · Archive in preparation" : "Past gatherings"}</p>
      <h2 id="archive-title">The PARMA Archives</h2>
      <p>What stays with us after the last track? We’re gathering photographs and films that tell the story from both sides of the stage.</p>
      {images.length > 0 && <div className="community-frames">
        {images.map(image => <figure key={String(image.id)}>
          <SiteImage src={`/media/${image.id}`} alt={String(image.alt)} loading="lazy" />
          {Boolean(image.description) && <figcaption>{String(image.description)}</figcaption>}
        </figure>)}
      </div>}
      {seasonalReview() && <SeasonalPlate slot="gathering" caption="A few friends under the trees. From the community album." />}
      {review && !seasonalReview() && !images.length && <ul className="community-frames">
        {placements.map(label => <li key={label}><span>Private placement</span>{label}</li>)}
      </ul>}
      {!review && !images.length && <p>We’ll share only the pieces that artists and guests give us permission to show.</p>}
    </section>
  );
}

export function CommunityStory({ chapter, founder }: { chapter: Chapter; founder: boolean }) {
  const create = chapter === "create";
  const memory = runtime().COMMUNITY_PREVIEW === "1" && runtime().COMMUNITY_MEMORY;
  return (
    <>
      <section id={create ? "collective" : "music"} className="community-essay" aria-labelledby="community-title">
        <div>
          <p className="community-label">{create ? "An open invitation" : "Looking back"}</p>
          <h2 id="community-title">{create ? "The Creative Collective" : "What the music leaves behind"}</h2>
        </div>
        <div>
          {create ? <>
            <p>What could a woodworker teach a DJ about resonance? What would a writer hear on a walk with someone who knows the forest by its birdsong?</p>
            <p>We’d love to bring musicians and DJs, visual artists, designers, artisans and craftspeople to the same table as writers, independent thinkers, entrepreneurs and naturalists. Imagine a workshop where a maker becomes a student halfway through the afternoon.</p>
            <p>You can arrive with an unfinished idea, change your mind and start again. Across genders, cultures and borders, there’s room here to question convention without prejudice or judgment. That freedom asks each of us to listen, respect boundaries and take care of the land.</p>
            <Link className="editorial-link" href="/gather">Follow the music to Gather</Link>
          </> : <>
            <p>Music and the psychedelic arts have long been part of Nibha’s creative community. A sound can pass from one person to another before either has found the words to say hello.</p>
            {memory && <><p>{memory}</p><p className="community-review">Private draft · Festival history and credits await confirmation.</p></>}
            <p>These are memories of past gatherings. You’ll find any confirmed dates on the <Link href="#events">community calendar</Link>.</p>
            {founder && <Link className="editorial-link" href="/meet-the-founder#raising-our-vibration">Read Nibha’s story</Link>}
          </>}
        </div>
      </section>
      {!create && <Archives />}
    </>
  );
}

export function CommunityInvitation({ founder }: { founder: boolean }) {
  return (
    <section className="community-invitation" id="join-hands" aria-labelledby="invitation-heading">
      <p className="community-label">One Earth. Shared existence. Infinite possibilities.</p>
      <h2 id="invitation-heading">Let’s Join Hands</h2>
      <p>What would you like to make, question or share? Tell us a little about your idea, who you’d bring together and how you’d care for this place along the way.</p>
      <div>
        <Link className="editorial-link" href={inquiryHref("General Inquiry")}>Share a community idea</Link>
        {founder && <Link className="editorial-link" href="/meet-the-founder#lets-join-hands">An invitation from Nibha</Link>}
      </div>
    </section>
  );
}
