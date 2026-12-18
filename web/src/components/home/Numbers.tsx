import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";
import { reduced } from "../../lib/motion";

const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789.#%&";
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

function Scramble({ text, active }: { text: string; active: boolean }) {
  const [out, setOut] = useState(text.replace(/./g, " "));

  useEffect(() => {
    if (!active) return;
    if (reduced()) {
      setOut(text);
      return;
    }
    let frame = 0;
    const id = window.setInterval(() => {
      frame++;
      const settled = Math.floor(frame / 3);
      setOut(
        Array.from(text)
          .map((c, i) => (i < settled ? c : (GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? c)))
          .join(""),
      );
      if (settled >= text.length) {
        window.clearInterval(id);
        setOut(text);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [active, text]);

  return <>{out}</>;
}

function Odometer({ value, active }: { value: number; active: boolean }) {
  return (
    <span className="hx-odo">
      <span className="sr">{value}</span>
      {String(value)
        .split("")
        .map((d, i) => {
          const n = Number(d);
          return (
            <span className="hx-odo__d" key={i} aria-hidden="true">
              <span
                className="hx-odo__strip"
                style={{ "--n": active ? (n === 0 ? 10 : n) : 0, "--i": i } as React.CSSProperties}
              >
                {DIGITS.map((x, j) => (
                  <i key={j}>{x}</i>
                ))}
              </span>
            </span>
          );
        })}
    </span>
  );
}

export function Numbers() {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);

  return (
    <section className="hx-num" aria-label="At a glance">
      <div className="wrap hx-num__grid" ref={ref}>
        <div className="hx-num__cell">
          <b>
            <Odometer value={40} active={seen} />+
          </b>
          <span>slash commands</span>
        </div>
        <div className="hx-num__cell">
          <b>
            <span className="sr">last.fm</span>
            <span aria-hidden="true">
              <Scramble text="last.fm" active={seen} />
            </span>
          </b>
          <span>powered, every scrobble counts</span>
        </div>
        <div className="hx-num__cell hx-num__cell--free" data-on={seen}>
          <b>
            free
            <svg viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 11 C 30 2, 50 17, 80 9 S 130 3, 160 10 S 190 9, 197 6" pathLength={1} />
            </svg>
          </b>
          <span>no paywall, no premium tier</span>
        </div>
      </div>
    </section>
  );
}
