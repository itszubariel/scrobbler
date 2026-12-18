import type { Part } from "../data/changelog";

export function Rich({ parts }: { parts: Part[] }) {
  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === "string") return p;
        if ("code" in p) return <code key={i}>{p.code}</code>;
        if ("strong" in p) return <strong key={i}>{p.strong}</strong>;
        if ("href" in p) {
          return (
            <a key={i} href={p.href} target="_blank" rel="noopener noreferrer">
              {p.text}
            </a>
          );
        }
        return (
          <span key={i} className="item-desc">
            <Rich parts={p.dim} />
          </span>
        );
      })}
    </>
  );
}
