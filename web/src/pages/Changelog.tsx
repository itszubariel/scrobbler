import { Note } from "../components/fx/Art";
import { PageHead } from "../components/PageHead";
import { Rich } from "../components/Rich";
import { releases } from "../data/changelog";
import { usePageTitle } from "../hooks/usePageTitle";
import { scrollToTarget } from "../lib/scroll";

const slug = (v: string) => `v-${v.replace(/[^\d]+/g, "-").replace(/^-|-$/g, "")}`;

const kind = (label: string): string => {
  if (label.includes("new")) return "new";
  if (label.includes("fix")) return "fix";
  if (label.includes("initial")) return "new";
  if (label.includes("infra") || label.includes("internal")) return "dev";
  return "imp";
};

export function Changelog() {
  usePageTitle("changelog · scrobbler");
  return (
    <main id="main" className="pg">
      <div className="wrap">
        <PageHead title="what’s new" sub="Updates, fixes and improvements to scrobbler, newest first." art={8} />
        <nav className="pg-jump" aria-label="Jump to release">
          {releases.map((r) => (
            <a
              key={r.version}
              href={`#${slug(r.version)}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(slug(r.version));
              }}
            >
              {r.version}
            </a>
          ))}
        </nav>
        <div className="pg-tl">
          {releases.map((r, i) => (
            <section className="pg-rel" id={slug(r.version)} key={r.version}>
              <div className="pg-rel__side" data-r>
                <i className="pg-rel__dot" />
                <b>{r.version}</b>
                <span>{r.date}</span>
                {r.latest ? <em className="pg-tag pg-tag--hot">latest</em> : null}
              </div>
              <div
                className={r.latest ? "pg-card pg-card--latest" : "pg-card"}
                data-r
                style={{ "--d": "80ms" } as React.CSSProperties}
              >
                {r.groups.map((g) => (
                  <div className="pg-grp" key={g.label}>
                    <div className="pg-chip" data-k={kind(g.label)}>
                      {g.label}
                    </div>
                    <ul>
                      {g.items.map((parts, j) => (
                        <li key={j} style={{ "--j": j } as React.CSSProperties}>
                          <Note kind={i + j} className="pg-bullet" />
                          <span>
                            <Rich parts={parts} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
