import { useEffect, useMemo, useRef, useState } from "react";
import { commandGroups } from "../../data/commands";
import { SearchIcon } from "../Icons";
import { SplitText } from "../fx/SplitText";

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const lower = text.toLowerCase();
  const q = query.toLowerCase();
  const out: React.ReactNode[] = [];
  let at = 0;
  let hit = lower.indexOf(q, at);
  while (hit !== -1) {
    if (hit > at) out.push(text.slice(at, hit));
    out.push(<mark key={hit}>{text.slice(hit, hit + q.length)}</mark>);
    at = hit + q.length;
    hit = lower.indexOf(q, at);
  }
  if (at < text.length) out.push(text.slice(at));
  return <>{out}</>;
}

export function Reference() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const input = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState("");
  const copyTimer = useRef(0);

  const copy = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => undefined);
    setCopied(cmd);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(""), 1500);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        input.current?.focus();
        input.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commandGroups
      .filter((g) => active === "all" || g.group === active)
      .map((g) => ({
        ...g,
        items: g.items.filter((c) => !q || `${c.cmd} ${c.usage} ${c.desc}`.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [query, active]);

  const q = query.trim();
  let row = 0;

  return (
    <section className="hx-sec" id="reference">
      <div className="wrap">
        <div className="hx-head">
          <h2 className="hx-h2">
            <SplitText text="every command" kinetic />
          </h2>
          <p>Search by name or by what you want to do. Press / to jump straight to the search box.</p>
        </div>
        <label className="hx-find">
          <SearchIcon />
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search commands, like “chart” or “friends”"
            autoComplete="off"
            aria-label="Search commands"
          />
          <kbd aria-hidden="true">/</kbd>
        </label>
        <div className="hx-pills">
          {["all", ...commandGroups.map((g) => g.group)].map((name) => (
            <button key={name} className="hx-pill" aria-pressed={active === name} onClick={() => setActive(name)}>
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" key={`${active}|${q}`}>
          {groups.length === 0 ? (
            <div className="hx-empty">
              <b>no match</b>
              nothing found for “{q}”. try a shorter word, like “chart” or “np”.
            </div>
          ) : (
            groups.map((g) => (
              <section className="hx-group" key={g.group}>
                <h3>{g.group}</h3>
                {g.items.map((c) => {
                  const i = row++;
                  return (
                    <div
                      className="hx-row"
                      key={c.cmd}
                      role="button"
                      tabIndex={0}
                      data-cursor-label="copy"
                      data-copied={copied === c.cmd}
                      onClick={() => copy(c.cmd)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          copy(c.cmd);
                        }
                      }}
                      style={{ "--i": Math.min(i, 14) } as React.CSSProperties}
                    >
                      <div className="hx-row__cmd">
                        <Highlight text={c.cmd} query={q} />
                        <span>
                          <Highlight text={c.usage} query={q} />
                        </span>
                      </div>
                      <p>
                        <Highlight text={c.desc} query={q} />
                      </p>
                    </div>
                  );
                })}
              </section>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
