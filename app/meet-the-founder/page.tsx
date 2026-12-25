import { seasonalReview } from "@/components/seasonal-archive";
import { SeasonalImage } from "@/components/seasonal-photos";
import { notFound } from 'next/navigation';
import { EditorialText } from '@/components/creative-sections';
import { SiteImage } from '@/components/site-image';
import Link from '@/components/site-link';
import { publishedOne, runtime } from '@/lib/cms-server';
import { founderChapters, hasFounderStory } from '@/lib/founder-story';
import './founder.css';

export function generateMetadata() {
  return {
    title: 'It Began with a Lake — Meet the Founder',
    description: 'Nibha’s first-person story of how PARMA began and the ecological and creative ideas that shape it.',
    robots: runtime().FOUNDER_PREVIEW === '1' ? { index: false, follow: false } : undefined,
  };
}

const pillars = ['Conserve', 'Regenerate', 'Create', 'Elevate', 'Unite', 'Explore', 'Evolve'];

function Placement({ children }: { children: string }) {
  return (
    <div className="founder-placement">
      <span>Photo placement</span>
      <p>{children}</p>
    </div>
  );
}

export default async function Founder() {
  const data = await publishedOne('homepage', 'home');
  if (!data || !hasFounderStory(data)) notFound();

  const review = runtime().FOUNDER_PREVIEW === '1';

  return (
    <article className="founder-page" aria-labelledby="founder-title">
      <header className="founder-header">
        <div className={review ? 'founder-wrap founder-header-layout' : 'founder-wrap'}>
          <div>
            {review && <p className="founder-review-label">Private editorial draft</p>}
            <p className="founder-kicker">Nibha · Founder &amp; Visionary</p>
            <h1 id="founder-title">It Began with a Lake</h1>
            <p className="founder-deck">The story of how I came to PARMA, what the land taught me, and the people I hope will make something here with me.</p>
          </div>
          {review && (seasonalReview() ? <div className="season-portrait"><SeasonalImage slot="founder" /><p>Private portrait study · Identity and permission pending</p></div> : <Placement>Nibha’s portrait</Placement>)}
        </div>
      </header>

      <div className="founder-wrap">
        <nav className="founder-nav" aria-label="Founder story chapters">
          <ul>
            {founderChapters.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ul>
        </nav>

        {founderChapters.map(({ key, id, title }, index) => (
          <section className="founder-chapter" key={key} id={id} aria-labelledby={index === 0 ? 'founder-title' : `${id}-title`}>
            <div className="founder-copy">
              {index > 0 && <h2 id={`${id}-title`}>{title}</h2>}
              <EditorialText text={data[key]} />
              {key === 'founderSanctuary' && (
                <ul className="founder-pillars" aria-label="PARMA’s seven pillars">
                  {pillars.map(pillar => <li key={pillar}>{pillar}.</li>)}
                </ul>
              )}
              {key === 'founderInvitation' && (
                <div className="founder-byline">
                  <p>Nibha</p>
                  <span>Founder &amp; Visionary, PARMA by Nibha</span>
                </div>
              )}
            </div>

            {index === 0 && (
              <>
                <figure className="founder-current-lake">
                  <SiteImage
                    src="/estate-media/DJI_0236-HDR-2400.jpg"
                    alt="Aerial view of the PARMA lake surrounded by Sierra foothill woodland"
                    width={2400}
                    height={1798}
                    loading="lazy"
                  />
                  <figcaption>PARMA’s lake and woodland, seen from above.</figcaption>
                </figure>
                {review && (
                  <div className="founder-placements">
                    <Placement>Before · The dry lake</Placement>
                    <Placement>During · Lake rehabilitation</Placement>
                    <Placement>After · The lake with water again</Placement>
                    <Placement>Returning wildlife</Placement>
                  </div>
                )}
              </>
            )}
            {review && key === 'founderGathering' && (
              <div className="founder-placements">
                <Placement>Previous festivals</Placement>
                <Placement>International artist collaborations</Placement>
              </div>
            )}
            {review && key === 'founderSanctuary' && (
              <div className="founder-placements">
                <Placement>Nibha’s previous mushroom project · Story and photos pending confirmation</Placement>
              </div>
            )}
          </section>
        ))}

        {review && (
          <aside className="founder-confirmation" aria-labelledby="founder-confirmation-title">
            <h2 id="founder-confirmation-title">Confirm before publication</h2>
            <p>Check the timeline, lake age and water source, relationships between the lakes, cause and scope of damage, repair credits and wildlife observations. Confirm the past festival details, artist origins, and all image and name permissions. The previous mushroom project needs its own verified details.</p>
          </aside>
        )}
        <Link className="editorial-link founder-return" href="/">← Return to PARMA</Link>
      </div>
    </article>
  );
}
