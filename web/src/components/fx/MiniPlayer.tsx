import { useEffect, useState } from "react";
import { feedEvents } from "../../data/home";
import { Equalizer } from "./Equalizer";

const TRACK_MS = 8000;

let dismissed = false;

export function MiniPlayer() {
  const [shown, setShown] = useState(false);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [closed, setClosed] = useState(dismissed);

  const close = () => {
    dismissed = true;
    setClosed(true);
  };

  useEffect(() => {
    const onScroll = () => {
      const foot = document.querySelector(".foot");
      const footVisible = foot ? foot.getBoundingClientRect().top < window.innerHeight : false;
      setShown(window.scrollY > window.innerHeight * 0.7 && !footVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setI((n) => n + 1), TRACK_MS);
    return () => window.clearTimeout(id);
  }, [i, paused]);

  const t = feedEvents[i % feedEvents.length]!;

  if (closed) return null;

  return (
    <div className="hx-mini" data-shown={shown} data-paused={paused}>
      <button
        className="hx-mini__main"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Resume sample player" : "Pause sample player"}
        data-cursor-label={paused ? "play" : "pause"}
        tabIndex={shown ? 0 : -1}
      >
        <span className="hx-mini__disc" aria-hidden="true" />
        <span className="hx-mini__txt" key={i}>
          <b>{t.track}</b>
          <span>{t.artist}</span>
        </span>
        <Equalizer bars={4} />
      </button>
      <button
        className="hx-mini__x"
        onClick={close}
        aria-label="Close sample player"
        data-cursor-label="close"
        tabIndex={shown ? 0 : -1}
      >
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <i
        className="hx-mini__bar"
        key={`${i}-${paused}`}
        style={{ "--dur": `${TRACK_MS}ms` } as React.CSSProperties}
        aria-hidden="true"
      />
    </div>
  );
}
