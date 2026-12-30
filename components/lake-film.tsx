"use client";

import { useEffect, useRef, useState } from "react";

type Connection = EventTarget & { saveData?: boolean };

const portraitPhone = "(max-width: 720px) and (orientation: portrait)";
const filmRoot = "/_review/film/v2/";

export function LakeFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const video = player.current!;
    const upright = matchMedia(portraitPhone);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;

    function chooseFilm() {
      const size = upright.matches ? "phone" : "desktop";
      const src = filmRoot + size + ".mp4";
      if (reduced.matches || connection?.saveData || !video.canPlayType("video/mp4")) {
        video.pause();
        video.removeAttribute("src");
        video.removeAttribute("poster");
        video.load();
        setAvailable(false);
        return;
      }
      if (video.getAttribute("src") === src) return;
      const pausedByVisitor = video.hasAttribute("src") && video.paused;
      video.muted = true;
      video.poster = filmRoot + size + ".jpg";
      video.src = src;
      setAvailable(true);
      if (!pausedByVisitor) video.play().catch(() => setPlaying(false));
    }

    chooseFilm();
    upright.addEventListener("change", chooseFilm);
    reduced.addEventListener("change", chooseFilm);
    connection?.addEventListener("change", chooseFilm);
    return () => {
      upright.removeEventListener("change", chooseFilm);
      reduced.removeEventListener("change", chooseFilm);
      connection?.removeEventListener("change", chooseFilm);
    };
  }, []);

  function toggle() {
    const video = player.current!;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <div className="estate-film">
      <picture>
        <source media={portraitPhone} srcSet="/_review/film/v2/phone.jpg" />
        <img src="/_review/film/v2/desktop.jpg" alt="The lake and wooded hills at PARMA seen from above" fetchPriority="high" />
      </picture>
      <video ref={player} muted loop playsInline preload="none" aria-hidden="true"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)} />
      {available && (
        <button type="button" aria-label={playing ? "Pause film" : "Play film"} onClick={toggle}>
          <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M5 3h3v14H5zM12 3h3v14h-3z" : "M5 3l12 7-12 7z"} />
          </svg>
        </button>
      )}
    </div>
  );
}
