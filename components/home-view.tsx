import { BrandMark } from "@/components/brand-mark";
import { BRAND_NAME } from "@/lib/brand";
import { SiteImage } from "@/components/site-image";
import Link from "@/components/site-link";
import { ArrowRight, ArrowUpRight, TreePine } from "lucide-react";
import { photos } from "@/lib/content";
import { Reveal, ScrollCue, FAQ } from "@/components/estate-ui";
import { Button, Photo, ContactSection } from "@/components/site-sections";
import { LifeSection } from "@/components/public-cms";
import { isStock, type ContentData } from "@/lib/cms-shared";
export function HomeView({
  home,
  life = [],
}: {
  home: ContentData;
  life?: Record<string, unknown>[];
}) {
  const heroSrc = String(home.heroImage || photos.lake);
  const featured = String(home.featuredExperiences)
    .split("\n")
    .filter(Boolean)
    .map((line, i) => {
      const [title, text, href, image] = line.split("|").map((x) => x.trim());
      return {
        number: String(i + 1).padStart(2, "0"),
        label: ["GATHER", "CREATE", "RESTORE"][i % 3],
        title,
        text,
        href: href || "/contact",
        image: image || photos.forest,
        link: "Explore the possibilities",
      };
    });
  const sections: Record<string, React.ReactNode> = {
    introduction: (
      <section id="introduction" className="introduction section-pad">
        <Reveal>
          <span className="eyebrow">
            <span className="tiny-line" /> A LIVING CREATIVE SANCTUARY
          </span>
          <div className="intro-grid">
            <h2>{String(home.introTitle)}</h2>
            <div>
              <TreePine className="intro-tree" size={42} strokeWidth={1} />
              <p className="lead">
                Creativity, community, and a little more room to be.
              </p>
              <p>{String(home.introText)}</p>
              <Link className="underlined-link" href="/estate">
                Meet PARMA by Nibha <ArrowUpRight size={17} />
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
    ),
    experiences: (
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
          {featured.map((x) => (
            <Reveal key={x.number}>
              <article className="experience-card">
                <Link href={x.href} className="experience-photo">
                  <SiteImage
                    src={x.image}
                    alt={
                      isStock(x.image)
                        ? `${x.title} — temporary stock placeholder`
                        : x.title
                    }
                    loading="lazy"
                  />
                  <span className="card-number">{x.number}</span>
                  <ArrowUpRight className="card-arrow" size={23} />
                  {isStock(x.image) && <small>ILLUSTRATIVE IMAGE</small>}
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
    ),
    lake: (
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
    ),
    dual: (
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
          <Link className="underlined-link" href="/restore">
            Explore restore <ArrowUpRight size={17} />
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
    ),
    gather: (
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
            Gather at PARMA by Nibha
          </Button>
        </Reveal>
        <span className="image-disclaimer">ILLUSTRATIVE STOCK PHOTOGRAPHY</span>
      </section>
    ),
    faq: (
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
    ),
    life: (
      <LifeSection
        images={Array.isArray(home.featuredImages) ? home.featuredImages : []}
        media={life}
      />
    ),
    contact: <ContactSection form />,
  };
  return (
    <>
      <section className="home-hero">
        <SiteImage
          className="hero-image"
          src={heroSrc}
          alt={
            isStock(heroSrc)
              ? "Illustrative stock landscape — not the PARMA by Nibha estate"
              : "PARMA by Nibha creative sanctuary"
          }
          fetchPriority="high"
        />
        {home.heroVideo && (
          <video
            className="hero-image"
            src={String(home.heroVideo)}
            autoPlay
            muted
            loop
            playsInline
            poster={heroSrc}
            aria-label="PARMA by Nibha estate film"
          />
        )}
        <div className="hero-shade" />
        <div className="hero-topline">
          <span>NEVADA CITY, CALIFORNIA</span>
          <span>A DIFFERENT WAY TO BE.</span>
        </div>
        <div className="home-hero-content">
          <span className="eyebrow">{String(home.positioning)}</span>
          <h1 className="editable-headline">
            {home.headline === BRAND_NAME ? <BrandMark /> : String(home.headline)
              .split("\n")
              .map((line, i, all) => (
                <span key={i}>
                  {i === all.length - 1 ? (
                    <>
                      {line.split(" ").slice(0, -1).join(" ")}{" "}
                      <em>{line.split(" ").at(-1)}</em>
                    </>
                  ) : (
                    line
                  )}
                  {i < all.length - 1 && <br />}
                </span>
              ))}
          </h1>
          <p>
            A private sanctuary in the Sierra Nevada foothills.
            <br />
            {String(home.subtitle)}
          </p>
          <div className="hero-actions">
            <Button href={String(home.primaryUrl)} light>
              {String(home.primaryLabel)}
            </Button>
            <Link className="text-link" href={String(home.secondaryUrl)}>
              {String(home.secondaryLabel)} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <ScrollCue />
          <span>25 ACRES. ENDLESS POSSIBILITIES.</span>
          <span className="hero-placeholder">
            {isStock(heroSrc) && <>TEMPORARY STOCK IMAGE · NOT THE ESTATE</>}
          </span>
        </div>
      </section>
      {(Array.isArray(home.sections) ? home.sections : [])
        .filter((x) => !x.startsWith("!"))
        .map((key) => (
          <div className="home-section-wrap" key={key}>
            {sections[key]}
          </div>
        ))}
    </>
  );
}
