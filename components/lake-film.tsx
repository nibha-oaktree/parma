"use client";

import { useEffect, useRef, useState } from "react";

type Connection = EventTarget & { saveData?: boolean };

export function LakeFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const video = player.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;

    function chooseFilm() {
      if (reduced.matches || connection?.saveData || !video.canPlayType("video/mp4")) {
        video.pause();
        video.removeAttribute("src");
        video.load();
        setAvailable(false);
        return;
      }
      const size = matchMedia("(max-width: 720px)").matches ? "phone" : "desktop";
      video.muted = true;
      video.src = "/_review/film/" + size + ".mp4";
      setAvailable(true);
      video.play().catch(() => setPlaying(false));
    }

    chooseFilm();
    reduced.addEventListener("change", chooseFilm);
    connection?.addEventListener("change", chooseFilm);
    return () => {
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
        <source media="(max-width: 720px)" srcSet="/_review/film/phone.jpg" />
        <img src="/_review/film/desktop.jpg" alt="Lily pads floating on the lake among the trees at PARMA" fetchPriority="high" />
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
