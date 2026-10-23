import { SiteImage } from "@/components/site-image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, TreePine } from "lucide-react";
import { nav, site, photos, inquiryHref, residences } from "@/lib/content";
import { Reveal } from "./estate-ui";
import { InquiryForm } from "./inquiry-form";
export function Button({
  children,
  href = "/contact",
  light = false,
}: {
  children: React.ReactNode;
  href?: string;
  light?: boolean;
}) {
  return (
    <Link className={`button ${light ? "button-light" : ""}`} href={href}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Photo({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`photo ${className}`}>
      <SiteImage
        src={src}
        alt={`${alt} — temporary stock placeholder, not PARMA`}
        loading="lazy"
      />
      <figcaption>
        ILLUSTRATIVE IMAGE · PROPERTY PHOTOGRAPHY COMING SOON
      </figcaption>
    </figure>
  );
}
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
}) {
  return (
    <section className="page-hero">
      <SiteImage
        className="hero-image"
        src={image}
        alt="Illustrative landscape — temporary stock placeholder"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="page-hero-content">
        <span className="eyebrow">PARMA / {eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <span className="image-disclaimer">ILLUSTRATIVE STOCK PHOTOGRAPHY</span>
    </section>
  );
}
export function ResidenceCards() {
  return (
    <div className="residence-grid">
      {residences.map((house, i) => (
        <Reveal key={house.slug}>
          <article className="residence-card">
            <Link href={`/stay/${house.slug}`} className="residence-photo">
              <SiteImage
                src={house.image}
                alt={`${house.name} mood image — stock placeholder`}
                loading="lazy"
              />
              <span>PLACEHOLDER IMAGE</span>
              <span className="residence-no">0{i + 1}</span>
            </Link>
            <div className="residence-copy">
              <span className="eyebrow">A PRIVATE PLACE WITHIN PARMA</span>
              <h3>
                <Link href={`/stay/${house.slug}`}>{house.name}</Link>
                <ArrowUpRight size={22} />
              </h3>
              <p>{house.description}</p>
              <div className="residence-specs">
                Bedrooms, bathrooms & guest capacity to be confirmed.
              </div>
              <div className="residence-links">
                <Link href={`/stay/${house.slug}`}>
                  Explore residence <ArrowRight size={15} />
                </Link>
                <Link href={inquiryHref("Short-Term House Rental", house.name)}>
                  Inquire <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
export function ContactSection({ form = false }: { form?: boolean }) {
  return (
    <section
      className={`contact-section ${form ? "with-form" : ""}`}
      id="inquire"
    >
      <SiteImage
        src={photos.forest}
        alt="Forest atmosphere — illustrative stock placeholder"
        loading="lazy"
      />
      <div className="contact-shade" />
      <div className="contact-inner">
        <Reveal>
          <span className="eyebrow">THE BEGINNING OF SOMETHING DIFFERENT</span>
          <h2>
            Your experience
            <br />
            begins here.
          </h2>
          <p>
            Whether you’re planning a quiet escape, an extended stay, a
            celebration, or something entirely your own, we’d love to hear what
            you have in mind.
          </p>
          {!form && (
            <Button href="/contact" light>
              Let’s make it yours
            </Button>
          )}
          <span className="contact-location">
            <TreePine size={15} />
            {site.location}
          </span>
          <small>Background: illustrative stock placeholder</small>
        </Reveal>
        {form && <InquiryForm compact />}
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <Link className="footer-brand" href="/">
            PARMA
          </Link>
          <p>
            A private nature estate in the
            <br />
            Sierra Nevada foothills.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {nav.map(([name, url]) => (
            <Link key={url} href={url}>
              {name}
            </Link>
          ))}
        </nav>
        <div className="footer-end">
          <TreePine size={34} strokeWidth={1} />
          <p>
            Stay. Create.
            <br />
            Gather. Restore.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PARMA. All rights reserved.</span>
        <div>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms & conditions</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
        <span>25 ACRES. ENDLESS POSSIBILITIES.</span>
      </div>
    </footer>
  );
}
