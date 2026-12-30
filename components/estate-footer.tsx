import type { ContentData } from "@/lib/cms-shared";
import { nav } from "@/lib/content";

import { SayHello } from "./visitor-message";
import { VisitorLink } from "./visitor-link";
import { isFinished } from "@/lib/visitor-pages";

const legal = [["Privacy", "/privacy"], ["Terms", "/terms"], ["Accessibility", "/accessibility"]];

function SocialButtons({ links, rail = false }: { links: string[][]; rail?: boolean }) {
  if (!links.length) return null;
  return (
    <nav className={rail ? "estate-social estate-rail" : "estate-social"} aria-label={rail ? "Social links" : "Footer social links"}>
      {links.map(([label, href]) => (
        <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            {label === "Instagram" ? <>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </> : label === "Facebook" ? (
              <path fill="currentColor" stroke="none" d="M14 22V13h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5c-.6-.1-1.8-.3-3-.3-3 0-5 1.8-5 5V9H7v4h3v9" />
            ) : <>
              <path d="M4 17a9.5 9.5 0 1 1 3 3L2 22Z" />
              <path d="M8 7q-2 2 2 6t6 2l-2-2-1.5 1-3-3 1-1.5L9 7Z" />
            </>}
          </svg>
        </a>
      ))}
    </nav>
  );
}

export function Footer({ settings, review, forms }: { settings: ContentData; review: boolean; forms: boolean }) {
  const phone = String(settings.whatsappNumber || "").replace(/[ ().+-]/g, "");
  const links = [
    ["WhatsApp", /^[1-9]\d{6,14}$/.test(phone) ? "https://wa.me/" + phone : ""],
    ["Facebook", String(settings.facebookUrl || "")],
    ["Instagram", String(settings.instagramUrl || "")],
  ].filter(([, href]) => href.startsWith("https://"));
  return (
    <>
      <SocialButtons links={links} rail />
      <SayHello forms={forms} email={String(settings.email || "")} whatsapp={links.find(([label])=>label==="WhatsApp")?.[1]} />
      <footer className="estate-base">
        <div className="estate-width">
          <div className="guest-address">
            <p>{String(settings.location)}</p>
            {settings.email && <a href={"mailto:"+settings.email}>{String(settings.email)}</a>}
          </div>
          <nav aria-label="Footer navigation">
            {[...nav.filter(([, href]) => review || href !== "#reservations"), ...legal.filter(([, path]) => isFinished(path))].map(([label, href]) => (
              <VisitorLink href={href} key={label} className={href === "#reservations" ? "footer-reservations" : undefined}>{label}</VisitorLink>
            ))}
          </nav>
          <SocialButtons links={links} />
        </div>
      </footer>
    </>
  );
}
