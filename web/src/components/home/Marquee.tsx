import { useEffect, useRef } from "react";
import { marqueeWords } from "../../data/home";
import { clamp, reduced } from "../../lib/motion";
import { Note } from "../fx/Art";

function Row({ outline }: { outline?: boolean }) {
  const items = [...marqueeWords, ...marqueeWords];
  return (
    <div className={outline ? "hx-mq__row hx-mq__row--o" : "hx-mq__row"}>
      <div className="hx-mq__track">
        {items.map((w, i) => (
          <span key={i}>
            {w}
            <Note kind={i} className="hx-mq__note" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const tracks = el.querySelectorAll<HTMLElement>(".hx-mq__track");
    let a = 0;
    let b = 0;
    let last = window.scrollY;
    let vel = 0;
    let raf = 0;
    let visible = false;

    const loop = () => {
      const y = window.scrollY;
      vel = vel * 0.88 + (y - last) * 0.12;
      last = y;
      const speed = 0.7 + Math.abs(vel) * 0.9;
      const w1 = (tracks[0]?.scrollWidth ?? 2) / 2;
      const w2 = (tracks[1]?.scrollWidth ?? 2) / 2;
      a = (a - speed) % w1;
      b = (b + speed) % w2;
      if (tracks[0]) tracks[0].style.transform = `translate3d(${a}px,0,0)`;
      if (tracks[1]) tracks[1].style.transform = `translate3d(${b - w2}px,0,0)`;
      el.style.setProperty("--skew", `${clamp(vel * -0.5, -7, 7).toFixed(2)}deg`);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible && !raf) {
        last = window.scrollY;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hx-mq" ref={root} aria-hidden="true">
      <Row />
      <Row outline />
    </div>
  );
}
