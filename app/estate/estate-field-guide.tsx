import { SiteImage } from '@/components/site-image';
import Link from '@/components/site-link';
import './estate-field-guide.css';

const destinations = [
  { href: '/stay', title: 'Stay', detail: 'The five residences' },
  { href: '/restore', title: 'Restore', detail: 'Sauna, steam room and cold plunge' },
  { href: '/create', title: 'Create', detail: 'Workshops and creative spaces' },
  { href: '/gather', title: 'Gather', detail: 'Indoor and outdoor gathering spaces' },
  { href: '/camp-rv', title: 'Camp & RV', detail: 'Camping and RV stays' },
];

export function EstateFieldGuide({ imageSrc }: { imageSrc: string }) {
  return (
    <section id="estate-field-guide" className="estate-field-guide" aria-labelledby="estate-field-title">
      <div className="estate-field-wrap">
        <div className="estate-field-heading">
          <p className="estate-field-kicker">Private review · Illustration concept</p>
          <h2 id="estate-field-title">The World of PARMA</h2>
          <p>
            A field journal for the Sierra foothills, where oak woodland gives way to open meadow
            and light settles on the water.
          </p>
        </div>
        <div className="estate-field-layout">
          <figure className="estate-field-plate">
            <SiteImage
              src={imageSrc}
              alt="Separate ink and watercolor studies of oak-covered hills, a lake edge, a timber shelter, an oak sprig and deer."
              width={1200}
              height={800}
              loading="lazy"
            />
            <figcaption>
              <strong>Artistic concept only.</strong> The vignettes are independent studies. Guest
              navigation requires a verified estate plan.
            </figcaption>
          </figure>
          <div className="estate-field-index">
            <h3>Explore the estate</h3>
            <p>Discover the lake, koi pond and changing landscape. Confirm facility access with the estate team before visiting.</p>
            <nav aria-label="Explore estate experiences">
              <ul>
                {destinations.map(({ href, title, detail }) => (
                  <li key={href}>
                    <Link href={href}>
                      <span><strong>{title}</strong><span>{detail}</span></span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="estate-field-future">
          <p className="estate-field-kicker">Future concept</p>
          <p><Link href="/create#future-concept">The enchanted greenhouse tea sanctuary</Link> is a proposed design.</p>
        </div>
      </div>
    </section>
  );
}
