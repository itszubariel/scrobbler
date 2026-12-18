import { useRef } from "react";
import type { ReactNode, PointerEvent } from "react";
import { clamp, finePointer, reduced } from "../../lib/motion";

export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;
    const r = el.getBoundingClientRect();
    const dx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
    const dy = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
    el.style.transition = "transform 0.12s linear";
    el.style.transform = `translate3d(${dx * 10}px, ${dy * 8}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.6s var(--ease)";
    el.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span ref={ref} className="hx-mag" onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  );
}
