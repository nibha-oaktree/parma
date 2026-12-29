import { published, publishedOne, runtime } from "@/lib/cms-server";
import { publicResidences } from "@/lib/public-content";
import { isStock, settingsDefault } from "@/lib/cms-shared";
import { SocialLinks } from "@/components/public-cms";
import { SiteImage } from "@/components/site-image";
import Link from "@/components/site-link";
import { ArrowRight, ArrowUpRight, TreePine } from "lucide-react";
import { nav, inquiryHref } from "@/lib/content";
import { Reveal } from "./estate-ui";
import { BrandMark } from "./brand-mark";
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
        alt={
          isStock(src) ? `${alt} — temporary stock placeholder, not PARMA by Nibha` : alt
        }
        loading="lazy"
      />
      {isStock(src) && (
        <figcaption>
          ILLUSTRATIVE IMAGE · PROPERTY PHOTOGRAPHY COMING SOON
        </figcaption>
      )}
    </figure>
  );
}
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt?: string;
}) {
  return (
    <section className="page-hero">
      {!isStock(image) && image && <SiteImage
        className="hero-image"
        src={image}
        alt={
          isStock(image)
            ? "Illustrative landscape — temporary stock placeholder"
            : imageAlt ?? title.replaceAll("\n", " ")
        }
        fetchPriority="high"
      />}
      <div className="hero-shade" />
      <div className="page-hero-content">
        <span className="eyebrow">PARMA by Nibha / {eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      {isStock(image) && (
        <span className="image-disclaimer">ESTATE PHOTOGRAPHY FORTHCOMING</span>
      )}
    </section>
  );
}
export async function ResidenceCards() {
  const residences = await publicResidences();
  return (
    <div className="residence-grid">
      {residences.map((house, i) => (
        <Reveal key={house.slug}>
          <article className="residence-card">
            <Link href={`/stay/${house.slug}`} className="residence-photo">
              <SiteImage
                src={house.image}
                alt={
                  isStock(house.image)
                    ? `${house.name} mood image — stock placeholder`
                    : house.name
                }
                loading="lazy"
              />
              {isStock(house.image) && <span>PLACEHOLDER IMAGE</span>}
              <span className="residence-no">0{i + 1}</span>
            </Link>
            <div className="residence-copy">
              <span className="eyebrow">A PRIVATE PLACE WITHIN PARMA by Nibha</span>
              <h3>
                <Link href={`/stay/${house.slug}`}>{house.name}</Link>
                <ArrowUpRight size={22} />
              </h3>
              <p>{house.description}</p>
              <div className="residence-specs">
                {house.bedrooms} bedrooms · {house.bathrooms} bathrooms ·{" "}
                {house.capacity} guests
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
export async function ContactSection({ form = false, title, description }: { form?: boolean; title?: string; description?: string }) {
  const settings = (await publishedOne("settings", "site")) || settingsDefault;
  return (
    <section
      className={`contact-section ${form ? "with-form" : ""}`}
      id="inquire"
    >

      <div className="contact-shade" />
      <div className="contact-inner">
        <Reveal>
          <span className="eyebrow">THE BEGINNING OF SOMETHING DIFFERENT</span>
          <h2>{title || "Bring your curiosity."}</h2>
          <p>
            {settings.stayStatus !== "Open" ? "PARMA is not taking stays at the moment. Tell us about an idea, a gathering or a question about the land." : description || "A stay, an idea, a gathering, a collaboration. Tell us what you are imagining. We begin with a conversation."}
          </p>
          {!form && (
            <Button href="/contact" light>
              Begin a conversation
            </Button>
          )}
          <span className="contact-location">
            <TreePine size={15} />
            {String(settings.location)}
          </span>

        </Reveal>
        {form && (
          <InquiryForm
            openForStays={settings.stayStatus === "Open"}
            publicContact={{ email: String(settings.email || ""), phone: String(settings.phone || "") }}
            compact
            houses={(await publicResidences()).map((h) => h.name)}
          />
        )}
      </div>
    </section>
  );
}
export async function Footer() {
  const settings = (await publishedOne("settings", "site")) || settingsDefault;
  const profiles = [...await published("social")];
  // Private review only. Leave published profiles and owner visibility controls intact.
  if (runtime().SEASONS_PREVIEW === "1" && !profiles.some(({ data }) => data.platform === "Instagram")) {
    profiles.push({
      id: "review-instagram",
      data: {
        name: "@parmabynibha",
        platform: "Instagram",
        url: "https://www.instagram.com/parmabynibha/",
        enabled: true,
      },
    });
  }
  return (
    <footer>
      <div className="footer-top">
        <div>
          <Link className="footer-brand" href="/">
            <BrandMark name={String(settings.name)} />
          </Link>
          <p>
            A living creative sanctuary in the
            <br />
            Sierra Nevada foothills.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {[
            ...nav,
            ["Restore", "/restore"],
            ["Beyond PARMA", "/around-parma"],
            ["Camp & RV", "/camp-rv"],
            ["Gallery", "/gallery"],
            ["Events", "/events"],
          ].map(([name, url]) => (
            <Link key={url} href={url}>
              {name}
            </Link>
          ))}
        </nav>
        <div className="footer-end">
          <TreePine size={34} strokeWidth={1} />
          <p>
            Question. Create.
            <br />
            Restore. Belong.
          </p>
        </div>
      </div>
      <div className="footer-contact">
        {settings.email && (
          <a href={`mailto:${settings.email}`}>{String(settings.email)}</a>
        )}
        {settings.phone && (
          <a href={`tel:${String(settings.phone).replace(/[^+0-9]/g, "")}`}>
            {String(settings.phone)}
          </a>
        )}
        <SocialLinks profiles={profiles} />
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {String(settings.name)}. All rights reserved.</span>
        <div>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms & conditions</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
        <span>A PLACE IN PROGRESS.</span>
      </div>
    </footer>
  );
}
