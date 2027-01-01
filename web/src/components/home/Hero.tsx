import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { feedEvents, heroTiles } from "../../data/home";
import { useProximity } from "../../hooks/useProximity";
import { finePointer, lerp, reduced } from "../../lib/motion";
import { Art, Note } from "../fx/Art";
import { Notes } from "../fx/Notes";
import { Equalizer } from "../fx/Equalizer";
import { Magnetic } from "../fx/Magnetic";
import { Sticker } from "../fx/Sticker";

const LINES = ["your", "music,", "shared."];

function Headline() {
  const ref = useRef<HTMLHeadingElement>(null);
  useProximity(ref, ".hx-ch", 320);

  let n = 0;
  return (
    <h1 className="hx-title" aria-label="your music, shared." ref={ref}>
      {LINES.map((line) => (
        <span key={line} className="hx-line" aria-hidden="true">
          {Array.from(line).map((c) => {
            const i = n++;
            return (
              <span key={i} className="hx-ch" style={{ "--i": i, "--dir": i % 2 ? 1 : -1 } as React.CSSProperties}>
                {c}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Tiles() {
  const [ping, setPing] = useState(-1);
  const off = useRef(0);

  const fire = (i: number) => {
    setPing(-1);
    window.clearTimeout(off.current);
    window.requestAnimationFrame(() => {
      setPing(i);
      off.current = window.setTimeout(() => setPing(-1), 1300);
    });
  };

  useEffect(() => {
    if (reduced()) return;
    const id = window.setInterval(() => fire(Math.floor(Math.random() * heroTiles.length)), 2800);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(off.current);
    };
  }, []);

  return (
    <div className="hx-tiles">
      {heroTiles.map((t, i) => (
        <div
          key={t.track}
          className={ping === i ? "hx-tile ping" : "hx-tile"}
          style={
            {
              "--x": t.x,
              "--y": t.y,
              "--s": t.size,
              "--d": t.depth,
              "--rot": `${t.rot}deg`,
              "--delay": `${900 + t.delay}ms`,
              "--fd": `${(i % 4) * 0.9}s`,
            } as React.CSSProperties
          }
        >
          <div className="hx-tile__card" onClick={() => fire(i)} data-cursor-label="scrobble">
            <i className="hx-tile__disc" />
            <Art p={t.pattern} className="hx-tile__art" />
            <span className="hx-tile__tag">
              <b>{t.track}</b>
              {t.artist}
            </span>
            <em>+1</em>
            {t.sticker ? <Sticker /> : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function Feed() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced()) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2400);
    return () => window.clearInterval(id);
  }, []);

  const items = [];
  for (let id = tick; id >= Math.max(0, tick - 2); id--) {
    const ev = feedEvents[id % feedEvents.length]!;
    items.push(
      <div key={id} className="hx-toast" style={{ "--age": tick - id } as React.CSSProperties}>
        <Equalizer bars={3} />
        <div>
          <b>{ev.user}</b> scrobbled
          <span>
            {ev.track} · {ev.artist}
          </span>
        </div>
      </div>,
    );
  }

  return (
    <div className="hx-feed" aria-hidden="true">
      {items}
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number; k: number }[]>([]);
  const burstId = useRef(0);

  const spray = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button, .hx-tile__card") || reduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const id = burstId.current++;
    const next = Array.from({ length: 4 }, (_, j) => ({
      id: id * 10 + j,
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      k: j,
    }));
    setBurst((b) => [...b.slice(-12), ...next]);
    window.setTimeout(() => setBurst((b) => b.filter((x) => !next.some((n) => n.id === x.id))), 1700);
  };

  useEffect(() => {
    const el = root.current;
    if (!el || reduced() || !finePointer()) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;

    const loop = () => {
      x = lerp(x, tx, 0.08);
      y = lerp(y, ty, 0.08);
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      raf = Math.abs(x - tx) + Math.abs(y - ty) < 0.002 ? 0 : requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hx-hero" ref={root} onClick={spray}>
      <Notes />
      <div className="wrap hx-hero__in">
        <div className="hx-live">
          <Equalizer />
          your scrobbles, live in discord
        </div>
        <Headline />
        <p className="hx-lede">
          scrobbler brings Last.fm to Discord. See what everyone is playing, compare taste with friends and find out
          who knows your favourite artist best.
        </p>
        <div className="hx-actions">
          <Magnetic>
            <Link className="btn" to="/invite">
              add to discord
            </Link>
          </Magnetic>
          <Magnetic>
            <a className="btn btn--ghost" href="https://app.scrobbler.top" target="_blank" rel="noopener noreferrer">
              open scrobbler web
            </a>
          </Magnetic>
        </div>
      </div>
      <Tiles />
      <Feed />
      {burst.map((b) => (
        <Note
          key={b.id}
          kind={b.k}
          className="hx-burst"
          style={{ left: b.x, top: b.y, "--a": `${(b.k - 1.5) * 38}px`, "--r": `${(b.k - 1.5) * 14}deg` }}
        />
      ))}
    </section>
  );
}
