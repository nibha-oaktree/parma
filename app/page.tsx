import { SiteImage } from "@/components/site-image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, TreePine } from "lucide-react";
import { photos, experiences } from "@/lib/content";
import { Reveal, ScrollCue, FAQ } from "@/components/estate-ui";
import { Button, Photo, ContactSection } from "@/components/site-sections";
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <SiteImage
          className="hero-image"
          src={photos.lake}
          alt="Forest-framed lake and mountain landscape — illustrative stock placeholder, not the PARMA estate"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>NEVADA CITY, CALIFORNIA</span>
          <span>A DIFFERENT WAY TO BE.</span>
        </div>
        <div className="home-hero-content">
          <span className="eyebrow">PRIVATE LAND. SHARED POSSIBILITIES.</span>
          <h1>
            Somewhere
            <br />
            out of the <em>ordinary.</em>
          </h1>
          <p>
            A private sanctuary in the Sierra Nevada foothills.
            <br />
            Stay. Create. Gather. Restore.
          </p>
          <div className="hero-actions">
            <Button href="/estate" light>
              Explore the estate
            </Button>
            <Link className="text-link" href="/contact">
              Plan your stay <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <ScrollCue />
          <span>25 ACRES. ENDLESS POSSIBILITIES.</span>
          <span className="hero-placeholder">
            TEMPORARY STOCK IMAGE · NOT THE ESTATE
          </span>
        </div>
      </section>
      <section id="introduction" className="introduction section-pad">
        <Reveal>
          <span className="eyebrow">
            <span className="tiny-line" /> NOT JUST A PLACE TO STAY
          </span>
          <div className="intro-grid">
            <h2>
              A little further
              <br />
              from the everyday.
              <br />
              <em>A little closer to you.</em>
            </h2>
            <div>
              <TreePine className="intro-tree" size={42} strokeWidth={1} />
              <p className="lead">A place to disconnect from the ordinary.</p>
              <p>
                Nestled within 25 acres of natural beauty, PARMA offers a
                different way to experience the Sierra Nevada foothills.
              </p>
              <p>
                A peaceful escape. A creative sanctuary. A place to celebrate,
                or reconnect with your community. Here, there’s room to make the
                experience your own.
              </p>
              <Link className="underlined-link" href="/estate">
                Meet PARMA <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </Reveal>
        <Reveal className="stats">
          <div>
            <strong>
              25<span> acres</span>
            </strong>
            <span>OF PRIVATE POSSIBILITY</span>
          </div>
          <div>
            <strong>05</strong>
            <span>PRIVATE RESIDENCES</span>
          </div>
          <div>
            <strong>
              05<span> acres</span>
            </strong>
            <span>OF STILL, PRIVATE LAKE</span>
          </div>
          <div>
            <strong>
              01<span> acre</span>
            </strong>
            <span>KOI POND & QUIET MOMENTS</span>
          </div>
        </Reveal>
        <div className="stats-foot">
          <span>CAMPING & RV ACCOMMODATIONS</span>
          <span>INDOOR & OUTDOOR GATHERING SPACES</span>
        </div>
      </section>
      <section className="experiences section-pad">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow">
              ONE ESTATE. YOUR OWN WAY TO EXPERIENCE IT.
            </span>
            <h2>Follow your nature.</h2>
          </div>
          <p>
            Come for the quiet.
            <br />
            Stay for what you find.
          </p>
        </Reveal>
        <div className="experience-grid">
          {experiences.map((x) => (
            <Reveal key={x.number}>
              <article className="experience-card">
                <Link href={x.href} className="experience-photo">
                  <SiteImage
                    src={x.image}
                    alt={`${x.title} — temporary stock placeholder`}
                    loading="lazy"
                  />
                  <span className="card-number">{x.number}</span>
                  <ArrowUpRight className="card-arrow" size={23} />
                  <small>ILLUSTRATIVE IMAGE</small>
                </Link>
                <span className="eyebrow">{x.label}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
                <Link className="underlined-link" href={x.href}>
                  {x.link}
                  <ArrowRight size={16} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="lake-section">
        <Photo src={photos.water} alt="Quiet lake landscape" />
        <div className="lake-copy">
          <Reveal>
            <span className="eyebrow">ROOM TO BREATHE</span>
            <h2>
              Let the world
              <br />
              <em>wait a while.</em>
            </h2>
            <p>
              A five-acre private lake. A one-acre koi pond. Forest, open land,
              and the kind of quiet you can feel.
            </p>
            <p>
              No two days need to look the same. There’s space here for
              stillness, discovery, and everything in between.
            </p>
            <Button href="/estate" light>
              Discover the land
            </Button>
          </Reveal>
        </div>
      </section>
      <section className="dual-section section-pad">
        <Reveal className="dual-block">
          <span className="eyebrow">RESTORE YOUR RHYTHM</span>
          <h2>
            Less rush.
            <br />
            <em>More ritual.</em>
          </h2>
          <p>
            Sauna, steam, cold plunge, and quiet moments in nature. Make space
            to come back to yourself.
          </p>
          <Link className="underlined-link" href="/wellness">
            Explore wellness <ArrowUpRight size={17} />
          </Link>
          <Photo src={photos.forest} alt="Sunlight through a forest" />
        </Reveal>
        <Reveal className="dual-block offset">
          <Photo src={photos.creative} alt="Hands-on craft workshop" />
          <span className="eyebrow">LET YOUR IDEAS WANDER</span>
          <h2>
            A different kind
            <br />
            <em>of workspace.</em>
          </h2>
          <p>
            Woodworking, welding, mushroom cultivation, and the possibility of a
            longer creative stay. Give your curiosity room to grow.
          </p>
          <Link className="underlined-link" href="/create">
            Find space to create <ArrowUpRight size={17} />
          </Link>
        </Reveal>
      </section>
      <section className="gather-banner">
        <SiteImage
          src={photos.gathering}
          alt="Gathering atmosphere — illustrative stock placeholder"
          loading="lazy"
        />
        <div className="hero-shade" />
        <Reveal>
          <span className="eyebrow">GOOD COMPANY. EXTRAORDINARY SETTING.</span>
          <h2>
            Bring your people.
            <br />
            Make it <em>meaningful.</em>
          </h2>
          <p>
            Weddings, retreats, celebrations, and ideas worth gathering around.
          </p>
          <Button href="/gather" light>
            Gather at PARMA
          </Button>
        </Reveal>
        <span className="image-disclaimer">ILLUSTRATIVE STOCK PHOTOGRAPHY</span>
      </section>
      <section className="faq-section section-pad">
        <Reveal>
          <span className="eyebrow">BEFORE YOU FIND YOUR WAY HERE</span>
          <h2>
            A few things
            <br />
            you might wonder.
          </h2>
          <Link className="underlined-link" href="/contact">
            Ask us anything <ArrowUpRight size={17} />
          </Link>
        </Reveal>
        <FAQ />
      </section>
      <ContactSection form />
    </>
  );
}
