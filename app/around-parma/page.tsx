import { PageHero, ContactSection } from '@/components/site-sections';
import Link from '@/components/site-link';
import { publishedOne } from '@/lib/cms-server';
import { nearbyDefaults } from '@/lib/nearby-content';
import { guideChapters, guideSeasons } from '@/lib/regional-guide';
import { GoldCountry } from './gold-country';
import './regional-guide.css';

export const metadata = {
  title: 'Beyond PARMA — A guide to the Sierra foothills',
  description: 'A seasonal guide to the world beyond PARMA, from Ananda Village and the South Yuba River to Sierra skiing, Gold Country history and food, and guided fungi education.',
};

export default async function Around() {
  const data = { ...nearbyDefaults, ...await publishedOne('homepage', 'home') };

  return (
    <>
      <div className="regional-page">
        <PageHero eyebrow="BEYOND OUR GATES" title={String(data.aroundTitle)} intro={String(data.aroundText)} image="" />
        <nav aria-label="Explore this guide" className="regional-nav">
          <ul className="regional-wrap">
            {guideChapters.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            <li><a href="#old-souls-wild-hearts">Old Souls &amp; Wild Hearts</a></li>
            <li><a href="#the-four-seasons">The Four Seasons</a></li>
          </ul>
        </nav>
        <div className="regional-wrap">
          <p className="regional-intro">Let PARMA be a place to return to after a day out. These destinations are independently run. Check current conditions, opening hours and reservations with each organizer.</p>
          <Link className="underlined-link regional-activities-link" href="/activities">Explore the Sierra · Activities &amp; Experiences →</Link>
          {guideChapters.map(({ id, title, description, note, links }) => (
            <section className="regional-chapter" id={id} key={id} aria-labelledby={`${id}-title`}>
              <div>
                <h2 id={`${id}-title`}>{title}</h2>
                <p>{description}</p>
                {note && <p className="regional-note">{note}</p>}
              </div>
              <ul className="regional-links">
                {links.map(({ href, label }) => (
                  <li key={href}><a href={href}>{label}<span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <GoldCountry />
        <section className="regional-seasons" id="the-four-seasons" aria-labelledby="regional-seasons-title">
          <div className="regional-wrap">
            <h2 id="regional-seasons-title">The Four Seasons</h2>
            <ul className="regional-season-grid">
              {guideSeasons.map(({ name, description, chapter, label }) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <a href={`#${chapter}`}>{label}</a>
                  {name === 'Winter' && <a href="#the-secret-world-of-fungi">Guided fungi education</a>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      <ContactSection />
    </>
  );
}
