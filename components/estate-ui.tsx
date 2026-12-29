"use client";
import { VisitorLink } from "./visitor-link";
import { isFinished } from "@/lib/visitor-pages";
import { BrandMark } from "@/components/brand-mark";
import { SiteImage } from "@/components/site-image";
import Link from "@/components/site-link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  X,
  Menu,
  TreePine,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { isStock } from "@/lib/cms-shared";
import {
  nav,
  gallery,
  galleryCategories,
  estateFeatures,
  type GalleryMedia,
} from "@/lib/content";

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7 }}
    >
      {children}
    </motion.div>
  );
}
function MenuLinks({ close }: { close?: () => void }) {
  return <>
    {nav.some(([, href]) => !isFinished(href)) && <span className="estate-next">Coming next</span>}
    {nav.map(([label, href], index) => (
      <VisitorLink key={label} href={href} onClick={close}
        className={index === nav.length - 1 ? "estate-action" : undefined}>
        {label}
      </VisitorLink>
    ))}
  </>;
}

export function Navigation({ name, logo }: { name: string; logo: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const wide = matchMedia("(min-width: 940px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  return (
    <>
      <Link className="skip estate-skip" href="#main">Skip to content</Link>
      <header className="estate-mast" onKeyDown={e => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }} onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}>
        <div className="estate-width">
          <Link href="/" aria-label={name + " home"} className="estate-name">
            {logo ? <SiteImage src={logo} alt={name} /> : <BrandMark name={name} />}
          </Link>
          <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="estate-menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <nav id="estate-menu" aria-label="Main navigation" data-open={open}>
            <MenuLinks close={() => setOpen(false)} />
          </nav>
        </div>
      </header>
    </>
  );
}
export function ScrollCue() {
  return (
    <Link className="scroll-cue" href="#introduction">
      <span>SCROLL TO DISCOVER</span>
      <ArrowDown size={18} />
    </Link>
  );
}
export function Map() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="map-layout">
      <div className="estate-map" aria-label="Conceptual estate map">
        <div className="contour c1" />
        <div className="contour c2" />
        <div className="contour c3" />
        <div className="map-lake">PRIVATE LAKE</div>
        <div className="map-pond">KOI POND</div>
        <span className="map-north">N ↑</span>
        {[
          "The land",
          "The lake",
          "The koi pond",
          "The residences",
          "Wellness",
          "Gathering grounds",
          "Creative spaces",
          "Camping",
          "RV areas",
        ].map((name, i) => (
          <button
            style={{
              left: `${[12, 46, 72, 25, 65, 82, 38, 13, 78][i]}%`,
              top: `${[20, 45, 22, 65, 68, 48, 23, 43, 82][i]}%`,
            }}
            className={`map-point ${selected === i ? "selected" : ""}`}
            onClick={() => setSelected(i)}
            aria-label={`Explore ${name}`}
            aria-pressed={selected === i}
            key={name}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
        <small>CONCEPTUAL ONLY · NOT TO SCALE</small>
      </div>
      <div className="map-info">
        <TreePine size={32} strokeWidth={1} />
        <span className="eyebrow">
          EXPLORE THE ESTATE · {String(selected + 1).padStart(2, "0")}
        </span>
        <h3>{estateFeatures[selected][0]}</h3>
        <p>{estateFeatures[selected][1]}</p>
        <p className="fineprint">
          Illustrative locations only. An accurate site plan and individual
          house positions are awaiting confirmation.
        </p>
        <div className="map-list">
          {[
            "Land",
            "Lake",
            "Koi pond",
            "Residences",
            "Wellness",
            "Gather",
            "Create",
            "Camp",
            "RV",
          ].map((x, i) => (
            <button
              key={x}
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Gallery({ media = gallery }: { media?: GalleryMedia[] }) {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const items = media.filter((x) => filter === "All" || x.category === filter);
  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight")
        setIndex((x) => (x === null ? null : (x + 1) % items.length));
      if (e.key === "ArrowLeft")
        setIndex((x) =>
          x === null ? null : (x - 1 + items.length) % items.length,
        );
      if (e.key === "Tab") {
        const list = Array.from(
          document.querySelectorAll<HTMLButtonElement>(".lightbox button"),
        );
        const first = list[0],
          last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", key);
      trigger.current?.focus();
    };
  }, [index, items.length]);
  return (
    <>
      <div className="filter-bar" aria-label="Filter gallery">
        {galleryCategories.map((x) => (
          <button
            key={x}
            onClick={() => setFilter(x)}
            aria-pressed={x === filter}
          >
            {x}
          </button>
        ))}
      </div>
      <p className="fineprint gallery-note">
        {media.some((x) => isStock(x.src))
          ? "VISUAL MOODBOARD · Stock images are temporary placeholders, not photographs of PARMA by Nibha."
          : "LIFE AT PARMA by Nibha · Photographs and films from the estate."}
      </p>
      <div className="gallery-grid">
        {items.map((x, i) => (
          <button
            key={x.category}
            className="gallery-image"
            onClick={(e) => {
              trigger.current = e.currentTarget;
              setIndex(i);
            }}
            aria-label={`Open ${x.title}${isStock(x.src) ? " — placeholder" : ""}`}
          >
            {x.kind === "video" ? (
              <video
                src={x.src}
                poster={x.poster}
                preload="none"
                muted
                playsInline
                aria-label={x.title}
              />
            ) : (
              <SiteImage
                loading="lazy"
                src={x.src}
                alt={
                  isStock(x.src)
                    ? `${x.title} — illustrative stock placeholder`
                    : x.title
                }
              />
            )}
            <span>
              {x.category}
              <Plus size={20} />
            </span>
          </button>
        ))}
      </div>
      {index !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <button
            ref={closeRef}
            className="lightbox-close"
            onClick={() => setIndex(null)}
            aria-label="Close image"
          >
            <X />
          </button>
          <button
            onClick={() => setIndex((index - 1 + items.length) % items.length)}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>
          <figure>
            {items[index].kind === "video" ? (
              <video
                src={items[index].src}
                poster={items[index].poster}
                controls
                playsInline
                aria-label={items[index].title}
              />
            ) : (
              <SiteImage
                src={items[index].src}
                alt={
                  isStock(items[index].src)
                    ? `${items[index].title} — stock placeholder`
                    : items[index].title
                }
              />
            )}
            <figcaption>
              {items[index].title} ·{" "}
              {isStock(items[index].src)
                ? "Temporary stock placeholder · "
                : ""}{" "}
              {index + 1}/{items.length}
            </figcaption>
          </figure>
          <button
            onClick={() => setIndex((index + 1) % items.length)}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
export function FAQ() {
  const [active, setActive] = useState<number | null>(null);
  const faqs = [
    [
      "Can I reserve the entire estate?",
      "Yes, inquiries for multiple houses or the entire estate are welcome. Availability, pricing, and arrangements are confirmed directly with the property team.",
    ],
    [
      "What can I do at the lake?",
      "The five-acre lake is part of the estate. Activities, swimming, fishing, and access permissions have not yet been confirmed. Please include your questions in your inquiry.",
    ],
    [
      "Are long-term stays available?",
      "Long-term rental inquiries are welcome for the five residences. House details, minimum stays, and availability are confirmed individually.",
    ],
    [
      "Can I host a retreat or celebration?",
      "We welcome inquiries for retreats, weddings, and private gatherings. Every event is subject to confirmed capacity, availability, necessary approvals, and safety requirements.",
    ],
  ];
  return (
    <div className="faqs">
      {faqs.map(([q, a], i) => (
        <div key={q}>
          <button
            aria-expanded={active === i}
            aria-controls={`answer-${i}`}
            onClick={() => setActive(active === i ? null : i)}
          >
            {q}
            {active === i ? <Minus size={17} /> : <Plus size={17} />}
          </button>
          <p id={`answer-${i}`} hidden={active !== i}>
            {a}
          </p>
        </div>
      ))}
    </div>
  );
}
