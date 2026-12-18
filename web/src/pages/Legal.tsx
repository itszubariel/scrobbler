import { useEffect, useState } from "react";
import { PageHead } from "../components/PageHead";
import { Rich } from "../components/Rich";
import { legalSections, legalUpdated } from "../data/legal";
import { usePageTitle } from "../hooks/usePageTitle";
import { scrollToTarget } from "../lib/scroll";

export function Legal() {
  usePageTitle("terms & privacy · scrobbler");
  const [active, setActive] = useState(legalSections[0]?.id ?? "");

  useEffect(() => {
    const els = legalSections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      let current = els[0]?.id ?? "";
      for (const el of els) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.35) current = el.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main id="main" className="pg">
      <div className="wrap">
        <PageHead title="terms & privacy" sub={`Last updated: ${legalUpdated}`} art={2} />
        <div className="pg-legal">
          <nav className="pg-toc" aria-label="On this page">
            {legalSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={active === s.id ? "on" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(s.id);
                }}
              >
                {s.title}
              </a>
            ))}
          </nav>
          <div>
            {legalSections.map((s) => (
              <section className="pg-sec" key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.blocks.map((b, bi) => (
                  <div className="pg-clause" key={b.heading} data-r style={{ "--d": `${(bi % 3) * 60}ms` } as React.CSSProperties}>
                    <h3>{b.heading}</h3>
                    {b.body.map((x, i) =>
                      "p" in x ? (
                        <p key={i}>
                          <Rich parts={x.p} />
                        </p>
                      ) : (
                        <ul key={i}>
                          {x.ul.map((li, j) => (
                            <li key={j}>
                              <Rich parts={li} />
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
