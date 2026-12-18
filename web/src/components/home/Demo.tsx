import { Fragment, useEffect, useRef, useState } from "react";
import { board, genres, mosaic, showcase, wrappedCells } from "../../data/home";
import { reduced } from "../../lib/motion";
import { Art } from "../fx/Art";
import { Count } from "../fx/Count";
import { Equalizer } from "../fx/Equalizer";
import { SplitText } from "../fx/SplitText";

type Phase = "menu" | "think" | "reply";

const HOLD = 4600;
const TYPE_START = 1000;

const style = (v: Record<string, string | number>) => v as React.CSSProperties;

function Np() {
  return (
    <div className="hx-embed hx-np">
      <div className="hx-np__cover">
        <i className="hx-np__disc" />
        <Art p={1} className="hx-np__art" />
      </div>
      <div className="hx-np__body">
        <small>user_one is listening to</small>
        <b>About You</b>
        <span>The 1975</span>
        <div className="hx-np__bar">
          <i />
        </div>
        <div className="hx-np__chips">
          <em>1,204 listeners</em>
          <em>you: 87 plays</em>
          <em>indie</em>
          <em>pop</em>
        </div>
      </div>
      <Equalizer bars={4} />
    </div>
  );
}

function Chart() {
  return (
    <div className="hx-embed">
      <b className="hx-embed__t">username’s Top Artists</b>
      <small className="hx-embed__s">All time · 3×3</small>
      <div className="hx-grid3">
        {mosaic.map((m, i) => (
          <div key={m.name} className="hx-cell" style={style({ "--i": i })}>
            <Art p={(i % 8) + 1} />
            <span>
              {m.name}
              <em>{m.plays} plays</em>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Taste() {
  return (
    <div className="hx-embed">
      <b className="hx-embed__t">username’s Taste Profile</b>
      <small className="hx-embed__s">Genres · Page 1 of 7</small>
      <div className="hx-bars">
        {genres.map((g, i) => (
          <div key={g.name} style={style({ "--i": i, "--w": g.pct / 14 })}>
            <span>{g.name}</span>
            <i />
            <em>{g.pct}%</em>
          </div>
        ))}
      </div>
    </div>
  );
}

function Wk() {
  return (
    <div className="hx-embed">
      <b className="hx-embed__t">Who knows The 1975</b>
      <small className="hx-embed__s">Top listeners in this server</small>
      <div className="hx-board">
        {board.map((r, i) => (
          <div key={r.user} style={style({ "--i": i, "--w": 1 - i * 0.17 })}>
            <span className="hx-board__r">{r.rank}</span>
            <span className="hx-board__u">{r.user}</span>
            <i />
            <em>{r.plays}</em>
          </div>
        ))}
      </div>
    </div>
  );
}

function Wrapped() {
  return (
    <div className="hx-embed">
      <b className="hx-embed__t">username’s Wrapped</b>
      <small className="hx-embed__s">Last 7 days</small>
      <div className="hx-cells">
        {wrappedCells.map((c, i) => (
          <div key={c.label} style={style({ "--i": i })}>
            <b>
              <Count text={c.value} delay={i * 110} />
            </b>
            <span>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Compat() {
  return (
    <div className="hx-embed hx-compat">
      <b className="hx-embed__t">you × mira</b>
      <small className="hx-embed__s">Taste compatibility</small>
      <div className="hx-compat__row">
        <span className="hx-av">y</span>
        <div className="hx-ring">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" className="hx-ring__t" />
            <circle cx="60" cy="60" r="52" className="hx-ring__p" pathLength={100} />
          </svg>
          <b>
            <Count text="87%" ms={1400} delay={200} />
          </b>
        </div>
        <span className="hx-av hx-av--b">m</span>
      </div>
      <div className="hx-compat__chips">
        {["The 1975", "Phoebe Bridgers", "Lorde", "Frank Ocean", "M83"].map((a, i) => (
          <em key={a} style={style({ "--i": i })}>
            {a}
          </em>
        ))}
      </div>
    </div>
  );
}

const TL = [12, 38, 61, 79, 104, 126, 142];

function Timeline() {
  const w = 300;
  const h = 120;
  const pts = TL.map((v, i) => [(i / (TL.length - 1)) * w, h - (v / 150) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w} ${h} L0 ${h} Z`;
  return (
    <div className="hx-embed">
      <b className="hx-embed__t">Unique artists discovered</b>
      <small className="hx-embed__s">Last 6 months · 142 artists</small>
      <svg className="hx-tl" viewBox={`-10 -10 ${w + 20} ${h + 34}`}>
        <path d={area} className="hx-tl__area" />
        <path d={line} className="hx-tl__line" pathLength={1} />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4.5} className="hx-tl__dot" style={style({ "--i": i })} />
        ))}
        {["jun", "jul", "aug", "sep", "oct", "nov", "dec"].map((m, i) => (
          <text key={m} x={(i / 6) * w} y={h + 20} className="hx-tl__x">
            {m}
          </text>
        ))}
      </svg>
    </div>
  );
}

function Streak() {
  return (
    <div className="hx-embed hx-streak">
      <b className="hx-embed__t">Streak: The 1975</b>
      <small className="hx-embed__s">Consecutive days scrobbled</small>
      <div className="hx-streak__n">
        <b>
          <Count text="27" ms={1700} delay={150} />
        </b>
        <span>days in a row</span>
      </div>
      <div className="hx-streak__grid">
        {Array.from({ length: 28 }, (_, i) => (
          <i key={i} data-on={i > 0} style={style({ "--i": i })} />
        ))}
      </div>
      <small className="hx-embed__s">longest: 41 days</small>
    </div>
  );
}

const responses: Record<string, () => React.JSX.Element> = {
  np: Np,
  chart: Chart,
  taste: Taste,
  wk: Wk,
  wrapped: Wrapped,
  compat: Compat,
  timeline: Timeline,
  streak: Streak,
};

function Typed({ text }: { text: string }) {
  const [slash, ...rest] = text.split(" ");
  return (
    <>
      <b className="hx-slash">{slash}</b>
      {rest.map((tok, i) => {
        const at = tok.indexOf(":");
        return (
          <Fragment key={i}>
            {" "}
            {at > 0 ? (
              <>
                <i>{tok.slice(0, at + 1)}</i>
                {tok.slice(at + 1)}
              </>
            ) : (
              tok
            )}
          </Fragment>
        );
      })}
    </>
  );
}

export function Demo() {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [phase, setPhase] = useState<Phase>("menu");
  const [typed, setTyped] = useState("");
  const item = showcase[active]!;
  const Response = responses[item.id]!;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (reduced()) {
      setTyped("");
      setPhase("reply");
      return;
    }
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    setPhase("menu");
    setTyped("");
    at(350, () => setTyped("/"));
    let t = TYPE_START;
    for (let i = 2; i <= item.full.length; i++) {
      const n = i;
      at(t, () => setTyped(item.full.slice(0, n)));
      t += item.full[i - 1] === " " ? 110 : 46;
    }
    at(t + 350, () => {
      setTyped("");
      setPhase("think");
    });
    at(t + 1600, () => setPhase("reply"));
    if (!pinned) at(t + 1600 + HOLD, () => setActive((a) => (a + 1) % showcase.length));
    return () => timers.forEach((x) => window.clearTimeout(x));
  }, [active, visible, run, pinned, item.full]);

  const pick = (i: number) => {
    setPinned(true);
    setActive(i);
    setRun((r) => r + 1);
  };

  const word = typed.split(" ")[0] ?? "";
  const hits = typed.startsWith("/") && !typed.includes(" ") ? showcase.filter((s) => s.cmd.split(" ")[0]!.startsWith(word)) : [];
  const hitAt = hits.findIndex((h) => h.id === item.id);
  const from = Math.max(0, Math.min(hitAt - 2, hits.length - 5));
  const menu = hits.slice(from, from + 5);
  const sent = phase !== "menu";

  return (
    <section className="hx-sec hx-demo" id="commands" ref={root}>
      <div className="wrap">
        <div className="hx-head">
          <h2 className="hx-h2">
            <SplitText text="type a slash, get an answer" kinetic />
          </h2>
        </div>
        <div className="hx-demo__grid">
          <div className="hx-demo__side">
            <div className="hx-rail" role="tablist" aria-label="Command examples">
              {showcase.map((s, i) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={i === active}
                  className={i === active ? "hx-rail__item on" : "hx-rail__item"}
                  onClick={() => pick(i)}
                  data-cursor-label={i === active ? "replay" : "play"}
                >
                  <span className="hx-rail__name">{s.name}</span>
                  <span className="hx-rail__cmd">{s.cmd}</span>
                  {i === active && !pinned && !reduced() ? (
                    <i
                      key={`${active}-${run}`}
                      className="hx-rail__bar"
                      style={style({ "--dur": `${TYPE_START + item.full.length * 55 + 1950 + HOLD}ms` })}
                    />
                  ) : null}
                </button>
              ))}
            </div>
            <p className="hx-demo__desc" key={item.id}>
              {item.desc}
            </p>
          </div>
          <div className="hx-win" aria-live="off">
            <div className="hx-win__bar">
              <i />
              <i />
              <i />
              <span># music</span>
            </div>
            <div className="hx-win__body">
              <div className="hx-win__feed">
                <div className="hx-msg hx-msg--old">
                  <span className="hx-av hx-av--c">a</span>
                  <div>
                    <b>ash</b>
                    <p>400 scrobbles today and i regret nothing</p>
                  </div>
                </div>
                <div className="hx-msg hx-msg--old">
                  <span className="hx-av hx-av--b">m</span>
                  <div>
                    <b>mira</b>
                    <p>who’s listening to the new lorde?</p>
                  </div>
                </div>
                <div className="hx-msg hx-msg--old">
                  <span className="hx-av hx-av--c">j</span>
                  <div>
                    <b>jun</b>
                    <p>me lol. anyone want to see who knows her best here?</p>
                  </div>
                </div>
                {sent ? (
                  <div className="hx-msg hx-msg--in" key={`u-${item.id}-${run}`}>
                    <span className="hx-av">y</span>
                    <div>
                      <b>you</b> <span className="hx-used">used</span> <b className="hx-slash">{item.cmd.split(" ")[0]}</b>
                    </div>
                  </div>
                ) : null}
                {sent ? (
                  <div className="hx-msg hx-msg--in hx-msg--bot" key={`b-${item.id}-${run}`}>
                    <img src="/assets/images/scrobbler_logo-winter.png" alt="" width={40} height={40} />
                    <div>
                      <b>scrobbler</b> <span className="hx-app">APP</span>
                      {phase === "think" ? (
                        <div className="hx-dots">
                          <i />
                          <i />
                          <i />
                        </div>
                      ) : (
                        <Response />
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="hx-composer">
              {menu.length > 0 ? (
                <div className="hx-menu">
                  {menu.map((m) => (
                    <div key={m.id} className="hx-menu__item" data-on={m.id === item.id}>
                      <b>{m.cmd.split(" ")[0]}</b>
                      <span>{m.name}</span>
                    </div>
                  ))}
                </div>
              ) : null}
              <div className="hx-composer__in">
                {typed ? <Typed text={typed} /> : <span className="hx-ph">Message # music</span>}
                {phase === "menu" ? <i className="hx-caret" /> : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
