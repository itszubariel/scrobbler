import { Note } from "./Art";

const NOTES = [
  { x: 4, s: 22, d: 0, t: 11 },
  { x: 14, s: 30, d: 3.5, t: 14 },
  { x: 27, s: 18, d: 7, t: 10 },
  { x: 41, s: 26, d: 1.5, t: 13 },
  { x: 52, s: 20, d: 5, t: 12 },
  { x: 63, s: 32, d: 8.5, t: 15 },
  { x: 77, s: 20, d: 2.5, t: 11 },
  { x: 90, s: 28, d: 6, t: 13 },
];

export function Notes() {
  return (
    <div className="hx-notes" aria-hidden="true">
      {NOTES.map((n, i) => (
        <Note
          key={i}
          kind={i}
          className={i % 3 === 0 ? "hx-notes__n alt" : "hx-notes__n"}
          style={{ "--x": `${n.x}%`, "--s": `${n.s}px`, "--d": `${n.d}s`, "--t": `${n.t}s` }}
        />
      ))}
    </div>
  );
}
