import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Equalizer } from "../components/fx/Equalizer";
import { PageHead } from "../components/PageHead";
import { useProximity } from "../hooks/useProximity";
import { usePageTitle } from "../hooks/usePageTitle";

type Health = "operational" | "degraded" | "down";
type ServiceKey = "website" | "bot" | "lastfm" | "database";

interface Day {
  date?: string;
  availability: number | null;
  downtimeMinutes?: number | null;
  highestStatus?: string | null;
}

interface Service {
  name: ServiceKey;
  status: Health;
  responseTime: number;
  history?: Day[];
}

interface StatusResponse {
  checkedAt: string;
  services: Service[];
}

const ORDER: ServiceKey[] = ["website", "bot", "lastfm", "database"];
const LABELS: Record<ServiceKey, string> = { website: "website", bot: "bot", lastfm: "last.fm", database: "database" };
const DAYS = 60;

function ago(iso: string | undefined): string {
  const t = iso ? new Date(iso).getTime() : NaN;
  if (isNaN(t)) return "unknown";
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 30) return "just now";
  if (s < 90) return "1 minute ago";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} minutes ago`;
  const h = Math.round(m / 60);
  if (h < 24) return h === 1 ? "1 hour ago" : `${h} hours ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "1 day ago" : `${d} days ago`;
}

function downtime(min: number | null | undefined): string {
  if (!min || min <= 0) return "0m";
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (!h) return `${m}m`;
  if (!m) return `${h}h`;
  return `${h}h ${m}m`;
}

function pad(history: Day[]): (Day | null)[] {
  const blanks: null[] = Array.from({ length: Math.max(0, DAYS - history.length) }, () => null);
  return [...blanks, ...history].slice(-DAYS);
}

function average(days: (Day | null)[]): number | null {
  const v = days.filter((d): d is Day & { availability: number } => typeof d?.availability === "number");
  if (!v.length) return null;
  return Math.round((v.reduce((a, d) => a + d.availability, 0) / v.length) * 100) / 100;
}

function tone(day: Day | null): "up" | "mid" | "low" | "none" {
  if (!day || typeof day.availability !== "number") return "none";
  if (day.availability >= 99) return "up";
  if (day.availability >= 50) return "mid";
  return "low";
}

interface TipState {
  day: Day | null;
  rect: DOMRect;
}

function Tooltip({ tip }: { tip: TipState | null }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !tip) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = Math.min(Math.max(8, tip.rect.left + tip.rect.width / 2 - w / 2), window.innerWidth - w - 8);
    let top = tip.rect.top - h - 12;
    if (top < 8) top = tip.rect.bottom + 12;
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }, [tip]);

  const day = tip?.day ?? null;
  return (
    <div className={tip ? "pg-tip on" : "pg-tip"} ref={ref}>
      {tip && day && typeof day.availability === "number" ? (
        <>
          <b>{day.date ?? ""}</b>
          <span>availability</span> {day.availability.toFixed(2)}%<br />
          <span>downtime</span> {downtime(day.downtimeMinutes)}
          <br />
          <span>highest status</span> {day.highestStatus ?? "unknown"}
        </>
      ) : tip ? (
        <>
          <b>{day?.date ?? "no date"}</b>
          <span>no data recorded</span>
        </>
      ) : null}
    </div>
  );
}

function Days({
  days,
  label,
  onTip,
}: {
  days: (Day | null)[];
  label: string;
  onTip: (t: TipState | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useProximity(ref, ".pg-day", 120);
  return (
    <div className="pg-days" ref={ref} role="img" aria-label={label}>
      {days.map((d, i) => (
        <div
          key={i}
          className="pg-day"
          data-s={tone(d)}
          style={{ "--i": i } as React.CSSProperties}
          onMouseEnter={(e) => onTip({ day: d, rect: e.currentTarget.getBoundingClientRect() })}
          onMouseLeave={() => onTip(null)}
          onClick={(e) => {
            e.stopPropagation();
            onTip({ day: d, rect: e.currentTarget.getBoundingClientRect() });
          }}
        />
      ))}
    </div>
  );
}

export function Status() {
  usePageTitle("status · scrobbler");
  const [data, setData] = useState<StatusResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const [tip, setTip] = useState<TipState | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/status");
      if (!res.ok) throw new Error("status");
      setData((await res.json()) as StatusResponse);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    void load();
    const id = window.setInterval(() => void load(), 60000);
    const hide = () => setTip(null);
    document.addEventListener("click", hide);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("click", hide);
    };
  }, [load]);

  const services = ORDER.map((k) => data?.services.find((s) => s.name === k)).filter((s): s is Service => !!s);
  let worst: Health = "operational";
  for (const s of services) {
    if (s.status === "down") worst = "down";
    else if (s.status === "degraded" && worst !== "down") worst = "degraded";
  }

  const overallState = failed ? "unknown" : data ? worst : "unknown";
  const overallText = failed
    ? "status unavailable"
    : !data
      ? "checking services…"
      : worst === "operational"
        ? "all systems operational"
        : worst === "degraded"
          ? "some systems are degraded"
          : "some systems are down";
  const overallMeta = failed
    ? "the status service didn’t answer. try again in a minute."
    : data
      ? `checked ${ago(data.checkedAt)}`
      : "";

  return (
    <main id="main" className="pg">
      <div className="wrap">
        <PageHead title="status" sub="Live operational status of every scrobbler service. Updates every minute." art={5} />
        <div className="pg-overall" data-s={overallState} role="status">
          <Equalizer bars={9} />
          <div>
            <b>{overallText}</b>
            <span>{overallMeta}</span>
          </div>
        </div>
        <div aria-live="polite" className="pg-svcs">
          {!failed &&
            services.map((svc, si) => {
              const days = pad(svc.history ?? []);
              const avg = average(days);
              return (
                <article className="pg-svc" key={svc.name} style={{ "--d": `${si * 90}ms` } as React.CSSProperties}>
                  <div className="pg-svc__head">
                    <h2>{LABELS[svc.name]}</h2>
                    <span className="pg-svc__rt">{svc.responseTime === -1 ? "timeout" : `${svc.responseTime}ms`}</span>
                    <span className="pg-state" data-s={svc.status}>
                      <i />
                      {svc.status}
                    </span>
                  </div>
                  <Days
                    days={days}
                    label={`${LABELS[svc.name]} availability over the last ${DAYS} days`}
                    onTip={setTip}
                  />
                  <div className="pg-svc__legend">
                    <span>{DAYS} days ago</span>
                    <span>{avg === null ? "no data yet" : `${avg.toFixed(2)}% availability`}</span>
                    <span>today</span>
                  </div>
                </article>
              );
            })}
        </div>
      </div>
      <Tooltip tip={tip} />
    </main>
  );
}
