import { Fragment, useEffect, useState } from "react";
import { voices } from "../../data/home";
import { useInView } from "../../hooks/useInView";
import { reduced } from "../../lib/motion";
import { SplitText } from "../fx/SplitText";
import { Tilt } from "../fx/Tilt";

export function Community() {
  const [ref, seen] = useInView<HTMLDivElement>(0.35);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(-1);

  useEffect(() => {
    if (!seen) return;
    if (reduced()) {
      setShown(voices.length);
      return;
    }
    const timers: number[] = [];
    let at = 250;
    voices.forEach((_, i) => {
      timers.push(window.setTimeout(() => setTyping(i), at));
      at += 1050;
      timers.push(
        window.setTimeout(() => {
          setTyping(-1);
          setShown(i + 1);
        }, at),
      );
      at += 500;
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [seen]);

  return (
    <section className="hx-sec" id="community">
      <div className="wrap">
        <div className="hx-head">
          <h2 className="hx-h2">
            <SplitText text="loved by music nerds" kinetic />
          </h2>
        </div>
        <div className="hx-chat" ref={ref}>
          {voices.slice(0, shown).map((v, i) => (
            <Tilt className="hx-bubble" key={v.name} data-side={i % 2 ? "r" : "l"} max={4}>
              <img
                src={`/assets/images/${v.img}`}
                alt=""
                width={52}
                height={52}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/scrobbler_logo-winter.png";
                }}
              />
              <div>
                <div className="hx-bubble__who">
                  {v.name}
                  <small>Discord user</small>
                </div>
                <p>
                  {v.text.split(" ").map((w, j) => (
                    <Fragment key={j}>
                      <span style={{ "--j": j } as React.CSSProperties}>{w}</span>{" "}
                    </Fragment>
                  ))}
                </p>
              </div>
            </Tilt>
          ))}
          {typing >= 0 ? (
            <article className="hx-bubble hx-bubble--typing" data-side={typing % 2 ? "r" : "l"}>
              <img
                src={`/assets/images/${voices[typing]!.img}`}
                alt=""
                width={52}
                height={52}
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/scrobbler_logo-winter.png";
                }}
              />
              <div className="hx-dots hx-dots--lg">
                <i />
                <i />
                <i />
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
