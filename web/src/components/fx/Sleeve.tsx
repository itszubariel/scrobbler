import { Art } from "./Art";

export function Sleeve({ p, className = "" }: { p: number; className?: string }) {
  return (
    <div className={`pg-sleeve ${className}`} aria-hidden="true">
      <i className="pg-sleeve__disc" />
      <Art p={p} className="pg-sleeve__art" />
    </div>
  );
}
