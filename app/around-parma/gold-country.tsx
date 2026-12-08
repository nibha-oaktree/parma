import Link from '@/components/site-link';
import { published, runtime } from '@/lib/cms-server';
import { littleBlackBookCategory } from '@/lib/cms-shared';
import './gold-country.css';

const sections = [
  {
    title: 'The stories beneath the streets',
    paragraphs: [
      'On Nevada City’s sloping streets, Victorian storefronts hold antique shops and independent boutiques. In Grass Valley, historic Mill Street and Empire Mine tell a different part of the region’s mining story. Gold Rush mining reshaped both towns and harmed Nisenan communities and homelands.',
      'Nevada City and Grass Valley are on the ancestral and present-day homelands of the Nevada City Rancheria Nisenan Tribe. Learn from Nisenan voices through the Tribally guided nonprofit HUṠWEJ and at ’Uba Seo, a gallery and cultural center for contemporary Indigenous art and storytelling.',
    ],
    links: [
      ['Nevada City walking tour', 'https://www.nevadacitychamber.com/nevada-city-things-to-do/nevada-city-walking-tour/'],
      ['Grass Valley and Nevada City Cultural District', 'https://www.nevadacountyarts.org/gv-nc-district'],
      ['Empire Mine State Historic Park', 'https://www.parks.ca.gov/?page_id=499'],
      ['HUṠWEJ: The Nisenan Tribe Today', 'https://www.huswej.org/nisenan-tribe-today'],
      ['’Uba Seo', 'https://www.ubaseo.org/'],
    ],
  },
  {
    title: 'After the lamps come on',
    paragraphs: [
      'In Nevada City, the National Exchange Hotel brings the old Broad Street streetscape into the evening. There’s dinner at Lola or a drink at the National Bar. In Grass Valley, the Holbrooke Hotel and Golden Gate Saloon offer another way to spend time inside Gold Country’s historic buildings.',
    ],
    links: [
      ['National Exchange Hotel', 'https://www.thenationalexchangehotel.com/'],
      ['Lola', 'https://www.thenationalexchangehotel.com/dining/lola/'],
      ['The National Bar', 'https://www.thenationalexchangehotel.com/dining/national-bar/'],
      ['Holbrooke Hotel', 'https://holbrooke.com/'],
      ['Golden Gate Saloon', 'https://holbrooke.com/dining/golden-gate-saloon/'],
    ],
  },
  {
    title: 'At the table',
    paragraphs: [
      'Start slowly over coffee at Communal Cafe, make a dinner plan around Sushi in the Raw, or look for seasonal cooking at Restaurant DaKan. A farmers market is a good place to meet the growers behind the region’s farm-to-table cooking. Discover organic produce from local growers such as Starbright Acres Family Farm and Mountain Bounty Farm.',
    ],
    links: [
      ['Communal Cafe', 'https://www.communalcafenc.com/'],
      ['Sushi in the Raw', 'https://www.sushiintheraw.net/'],
      ['Restaurant DaKan', 'https://www.restaurantdakan.com/'],
      ['Nevada City Farmers Market', 'https://www.ncfarmersmarket.org/about'],
      ['Starbright Acres Family Farm', 'https://www.starbrightacresfarm.com/'],
      ['Mountain Bounty Farm', 'https://mountainbountyfarm.com/'],
    ],
    photo: 'Seasonal produce, growers or an independent kitchen',
  },
  {
    title: 'The people making things',
    paragraphs: [
      'Follow the sound of a rehearsal, an open gallery door or the hand-painted sign of a vintage shop. The Nevada Theatre and Miners Foundry Cultural Center give film, performance and live music a place in the old downtown. Look through the local arts calendar for festivals and artist-led events, and leave time for handmade jewelry, vintage fashion and work by local makers.',
    ],
    links: [
      ['Nevada Theatre', 'https://nevadatheatre.com/'],
      ['Miners Foundry Cultural Center', 'https://minersfoundry.org/'],
      ['Nevada City artists and galleries', 'https://www.nevadacitychamber.com/nevada-city-things-to-do/art-galleries-and-artists/'],
      ['Nevada County arts calendar', 'https://www.nevadacountyarts.org/calendar'],
    ],
  },
];

function PhotoPlacement({ subject }: { subject: string }) {
  return (
    <div className="gold-country-photo">
      <p>Photo placement</p>
      <span>{subject}</span>
    </div>
  );
}

async function LittleBlackBook() {
  const today = new Date().toISOString().slice(0, 10);
  const entries = (await published('journal'))
    .filter(({ data }) => data.category === littleBlackBookCategory && String(data.date) <= today)
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)));

  return (
    <section className="gold-country-notebook" aria-labelledby="little-black-book-title">
      <h3 id="little-black-book-title">Nibha’s Little Black Book</h3>
      {entries.length ? (
        <ul>
          {entries.map(({ id, data }) => (
            <li key={id}>
              <Link href={`/journal/${data.slug}`}>{String(data.title)}</Link>
              {data.excerpt && <p>{String(data.excerpt)}</p>}
            </li>
          ))}
        </ul>
      ) : <p>A space for Nibha’s own recommendations. Her published picks will appear here.</p>}
    </section>
  );
}

export function GoldCountry() {
  const showPhotoPlacements = runtime().GOLD_COUNTRY_PREVIEW === '1';
  return (
    <section className="gold-country" id="old-souls-wild-hearts" aria-labelledby="gold-country-title">
      <div className="gold-country-opening">
        <div className="regional-wrap">
          <p className="gold-country-location">Nevada City & Grass Valley</p>
          <h2 id="gold-country-title">Old Souls &amp; Wild Hearts</h2>
          <p className="gold-country-lead">
            A morning at PARMA might begin in silence beside the lake. In town, the day has another rhythm.
            Shop doors open onto old streets, market tables fill, and music spills out of rooms built
            in another century. Make time for both.
          </p>
        </div>
      </div>

      <div className="regional-wrap gold-country-body">
        {showPhotoPlacements && <PhotoPlacement subject="Historic downtown at blue hour" />}
        {sections.map(({ title, paragraphs, links, photo }) => (
          <section className="gold-country-story" key={title} aria-label={title}>
            <div>
              <h3>{title}</h3>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {showPhotoPlacements && photo && <PhotoPlacement subject={photo} />}
            </div>
            <ul className="regional-links">
              {links.map(([label, href]) => (
                <li key={href}><a href={href}>{label}<span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </section>
        ))}
        <LittleBlackBook />
      </div>
    </section>
  );
}
