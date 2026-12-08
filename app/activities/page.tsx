import { ContactSection, PageHero } from '@/components/site-sections';
import { SiteImage } from '@/components/site-image';
import Link from '@/components/site-link';
import { publicMedia, runtime } from '@/lib/cms-server';
import { activityAlbum, activityCollections } from '@/lib/sierra-activities';
import './activities.css';

export const metadata = {
  title: 'Explore the Sierra — Activities & Experiences',
  description: 'Start in North San Juan on the San Juan Ridge and explore the Sierra foothills, Gold Country, the Lost Sierra, Sierraville and Lake Tahoe from PARMA.',
};

export default async function Activities() {
  const placeholders = runtime().ACTIVITIES_PREVIEW === '1';
  const collections = await Promise.all(activityCollections.map(async (collection) => ({
    ...collection,
    photo: (await publicMedia(undefined, activityAlbum(collection.id), 'image'))[0],
  })));

  return (
    <>
      <div className="sierra-page">
        <PageHero
          eyebrow="ACTIVITIES & EXPERIENCES"
          title="Explore the Sierra"
          intro="Begin in North San Juan, on the San Juan Ridge in Nevada County, California. Give yourself time for the country around PARMA."
          image="/estate-media/DJI_0236-HDR-2400.jpg"
          imageAlt="Aerial view of PARMA’s lake and surrounding Sierra foothill woodland"
        />

        <div className="sierra-wrap">
          <div className="sierra-intro">
            <Link href="/around-parma">← Beyond PARMA</Link>
            <p>Spend a morning on the Ridge or set out for a longer day in the mountains. Check seasonal access, hours and reservations with each destination before you go.</p>
          </div>
          <nav aria-label="Browse Sierra collections" className="sierra-nav">
            <ul>
              {collections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            </ul>
          </nav>

          <div className="sierra-grid">
            {collections.map(({ id, title, season, intro, activities, links, photograph, photo }) => (
              <article className="sierra-card" id={id} key={id} aria-labelledby={`${id}-heading`}>
                {photo?.id ? (
                  <SiteImage
                    className="sierra-card-image"
                    src={`/media/${photo.id}`}
                    alt={String(photo.alt || photo.name || title)}
                    loading="lazy"
                    width={900}
                    height={560}
                  />
                ) : placeholders && (
                  <div className="sierra-card-placeholder">
                    <span>Photo placement</span>
                    <p>{photograph}</p>
                  </div>
                )}
                <div className="sierra-card-content">
                  <p className="sierra-season">{season}</p>
                  <h2 id={`${id}-heading`}>{title}</h2>
                  <p>{intro}</p>
                  <details>
                    <summary>Activities and visitor links <span className="sierra-sr-only">for {title}</span></summary>
                    <ul className="sierra-copy">{activities.map((activity) => <li key={activity}>{activity}</li>)}</ul>
                    <ul className="sierra-links">
                      {links.map(([label, href]) => <li key={href}><Link href={href}>{label}<span aria-hidden="true">{href.startsWith('/') ? '→' : '↗'}</span></Link></li>)}
                    </ul>
                  </details>
                </div>
              </article>
            ))}
          </div>
          {placeholders && <p className="sierra-video-note">Future media placement · Short destination films from the PARMA video editor</p>}
        </div>
      </div>
      <ContactSection />
    </>
  );
}
