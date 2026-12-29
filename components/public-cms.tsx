import Link from "@/components/site-link";
import {
  Music2,
  Pin,
  MessageCircle,
  Link as LinkIcon,
  ArrowUpRight,
} from "lucide-react";
import { SiteImage } from "./site-image";
import { isStock, type ContentData } from "@/lib/cms-shared";
import { published, publishedOne, publicMedia } from "@/lib/cms-server";
import { inquiryHref } from "@/lib/content";
export function SocialLinks({
  profiles,
}: {
  profiles: { id: string; data: ContentData }[];
}) {
  const icons = {
    TikTok: Music2,
    Pinterest: Pin,
    WhatsApp: MessageCircle,
    Other: LinkIcon,
  };
  return (
    <div className="social-links">
      {profiles
        .filter((x) => x.data.enabled)
        .map(({ id, data }) => {
          const Icon =
            icons[String(data.platform) as keyof typeof icons] || LinkIcon;
          return (
            <a
              key={id}
              href={String(data.url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${data.name} on ${data.platform}`}
            >
              {["Instagram", "Facebook", "YouTube"].includes(
                String(data.platform),
              ) ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  {data.platform === "Instagram" ? (
                    <>
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                    </>
                  ) : data.platform === "Facebook" ? (
                    <path d="M14 22V13h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5c-.6-.1-1.8-.3-3-.3-3 0-5 1.8-5 5V9H7v4h3v9" />
                  ) : (
                    <>
                      <rect x="2" y="5" width="20" height="14" rx="4" />
                      <path d="m10 9 6 3-6 3Z" fill="currentColor" />
                    </>
                  )}
                </svg>
              ) : (
                <Icon size={18} />
              )}
              <span>
                {String(data.platform === "Other" ? data.name : data.platform)}
              </span>
            </a>
          );
        })}
    </div>
  );
}
export function LifeSection({
  images,
  media = [],
}: {
  images: string[];
  media?: Record<string, unknown>[];
}) {
  const useMedia = media.length > 0 && !images.some((src) => !isStock(src));
  return (
    <section className="life-section section-pad">
      <div className="section-heading">
        <div>
          <span className="eyebrow">LIFE AT PARMA by Nibha</span>
          <h2>Life, as it unfolds.</h2>
        </div>
        <p>Quiet moments. Unexpected company. Work in progress.</p>
      </div>
      {!media.length && !images.length && <div className="editorial-gallery-empty"><span>FROM WITHIN THE ESTATE</span><p>Estate photographs and films will appear here as the story unfolds.</p><Link className="editorial-link" href="/journal">Read the field notes</Link></div>}
      <div className="life-grid">
        {(useMedia
          ? media
              .filter((m) => /^(image|video)\//.test(String(m.mime)))
              .map((m) => ({
                src: `/media/${m.id}`,
                alt: String(m.alt || m.name),
                url: String(m.social_url || ""),
                video: String(m.mime).startsWith("video/"),
              }))
          : images.map((src) => ({
              src,
              alt: isStock(src)
                ? "Creative sanctuary moodboard — stock placeholder"
                : "Life at PARMA by Nibha",
              url: "",
              video: false,
            }))
        )
          .slice(0, 6)
          .map((m, i) => (
            <figure key={`${m.src}-${i}`}>
              {m.video ? <><video src={m.src} controls playsInline preload="metadata" aria-label={m.alt}/>{m.url && <a href={m.url} target="_blank" rel="noopener noreferrer">View the moment</a>}</> : m.url ? (
                <a href={m.url} target="_blank" rel="noopener noreferrer">
                  <SiteImage src={m.src} alt={m.alt} loading="lazy" />
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <SiteImage src={m.src} alt={m.alt} loading="lazy" />
              )}
              {isStock(m.src) && (
                <figcaption>ILLUSTRATIVE STOCK IMAGE</figcaption>
              )}
            </figure>
          ))}
      </div>
    </section>
  );
}
const standardConditions = new Set([
  "By inquiry, subject to confirmation",
  "Subject to availability, appropriate supervision, safety requirements, and applicable permissions",
]);

function customCondition(value: unknown) {
  const line = String(value || "").trim().replace(/\s+/g, " ");
  return standardConditions.has(line.replace(/\.$/, "")) ? "" : line;
}

export async function FacilityConditions() {
  if ((await publishedOne("settings", "site"))?.stayStatus !== "Open") {
    return <p className="fineprint facility-conditions">PARMA is not taking stays at the moment. Access depends on safety and permits.</p>;
  }
  return <p className="fineprint facility-conditions">Everything here is by arrangement and subject to availability, safety and permits.</p>;
}

export async function FacilityCollection({ group }: { group?: string }) {
  const openForStays = (await publishedOne("settings", "site"))?.stayStatus === "Open";
  const items = (await published("facilities")).filter(
    (x) => group ? x.data.group === group : !x.id.startsWith("visit-"),
  );
  return (
    <div className="feature-list">
      {items.map(({ id, data }) => (
        <article className="feature-item" key={id}>
          <div>
            {data.image && (
              <SiteImage
                className="facility-image"
                src={String(data.image)}
                alt={
                  isStock(String(data.image))
                    ? "Facility atmosphere — illustrative stock placeholder"
                    : String(data.name)
                }
                loading="lazy"
              />
            )}
            <h3>{String(data.name)}</h3>
            <p>{!openForStays && id === "rv" ? "RV parking and hookup details are still to be confirmed." : id === "private-lake"
              ? String(data.description).replace("Activities and access permissions are to be confirmed.", "").trim()
              : String(data.description)}</p>
            {data.amenities && <p>{String(data.amenities)}</p>}
            {[openForStays && data.availability, data.rules].map(customCondition).filter(Boolean).map((line, index) => (
              <p key={index} className="fineprint">{line}</p>
            ))}
            {Array.isArray(data.gallery) && data.gallery.length > 0 && (
              <div className="facility-gallery">
                {data.gallery.map((src, i) => (
                  <SiteImage
                    key={`${src}-${i}`}
                    src={src}
                    alt={`${data.name} photograph`}
                    loading="lazy"
                  />
                ))}
              </div>
            )}
            <Link
              className="underlined-link"
              href={inquiryHref(String(data.interest || "General Inquiry"))}
            >
              {openForStays ? String(data.inquiryLabel || "Inquire about this experience") : "Ask about this experience"}{" "}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Markdown({ text }: { text: string }) {
  function inline(line: string) {
    return line
      .split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https:\/\/[^\s)]+\))/g)
      .map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**"))
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*") && part.endsWith("*"))
          return <em key={i}>{part.slice(1, -1)}</em>;
        const match = part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
        if (match) {
          try {
            const u = new URL(match[2]);
            if (!u.username && !u.password)
              return (
                <a
                  key={i}
                  href={u.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {match[1]}
                </a>
              );
          } catch {
            return part;
          }
        }
        return part;
      });
  }
  return (
    <div className="journal-body">
      {text.split("\n").map((line, i) =>
        line.startsWith("## ") ? (
          <h2 key={i}>{inline(line.slice(3))}</h2>
        ) : line.startsWith("# ") ? (
          <h2 key={i}>{inline(line.slice(2))}</h2>
        ) : line.startsWith("- ") ? (
          <p className="journal-list-item" key={i}>
            • {inline(line.slice(2))}
          </p>
        ) : line ? (
          <p key={i}>{inline(line)}</p>
        ) : (
          <br key={i} />
        ),
      )}
    </div>
  );
}
export async function EventCalendar() {
  const events = (await published("events")).sort((a, b) =>
    String(a.data.date).localeCompare(String(b.data.date)),
  );
  return (
    <section className="section-pad events-section" id="events">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE COMMUNITY CALENDAR</span>
          <h2>Something to gather around.</h2>
        </div>
        <Link className="underlined-link" href="/events">
          View all events <ArrowUpRight size={16} />
        </Link>
      </div>
      <EventList entries={events} />
    </section>
  );
}
export function EventList({
  entries,
}: {
  entries: { id: string; data: ContentData }[];
}) {
  if (!entries.length)
    return (
      <div className="public-empty">
        <span className="eyebrow">THE NEXT CHAPTER IS TAKING SHAPE</span>
        <h3>Good things are growing.</h3>
        <p>
          No public events have been announced yet. Tell us what you’d like to
          bring to PARMA by Nibha.
        </p>
        <Link className="underlined-link" href={inquiryHref("Private Event")}>
          Start a conversation ↗
        </Link>
      </div>
    );
  return (
    <div className="event-list">
      {entries.map(({ id, data }) => (
        <Link key={id} href={`/events/${data.slug}`} className="event-row">
          <time dateTime={String(data.date)}>
            <strong>{String(data.date).slice(8)}</strong>
            <span>
              {new Date(String(data.date) + "T12:00:00").toLocaleDateString(
                "en-US",
                { month: "short", year: "numeric" },
              )}
            </span>
          </time>
          <div>
            <span className="eyebrow">
              {String(data.category)}
              {data.completed ? " · COMPLETED" : ""}
            </span>
            <h3>{String(data.title)}</h3>
            <p>{String(data.description).slice(0, 180)}</p>
          </div>
          {data.image && (
            <SiteImage
              src={String(data.image)}
              alt={String(data.title)}
              loading="lazy"
            />
          )}
          <ArrowUpRight size={20} />
        </Link>
      ))}
    </div>
  );
}
export async function ManagedGallery() {
  const media = await publicMedia();
  return media.map((m) => ({
    src: `/media/${m.id}`,
    category:
      (
        {
          HOMEPAGE: "Estate",
          ESTATE: "Estate",
          LAKE: "Lake",
          "KOI POND": "Nature",
          HOUSES: "Residences",
          CAMPING: "Camping",
          RV: "RV Areas",
          WELLNESS: "Wellness",
          EVENTS: "Events",
          WORKSHOPS: "Creative Spaces",
          COMMUNITY: "Events",
          NATURE: "Nature",
        } as Record<string, string>
      )[String(m.category)] || "Nature",
    title: String(m.alt || m.name),
    kind: String(m.mime).startsWith("video/")
      ? ("video" as const)
      : ("photo" as const),
  }));
}
