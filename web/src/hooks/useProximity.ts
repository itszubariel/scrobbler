import { useEffect } from "react";
import type { RefObject } from "react";
import { clamp, finePointer, lerp, reduced } from "../lib/motion";

export function useProximity(ref: RefObject<HTMLElement | null>, selector: string, radius = 280): void {
  useEffect(() => {
    const root = ref.current;
    if (!root || reduced() || !finePointer()) return;
    let els: HTMLElement[] = [];
    const current: number[] = [];
    let visible = false;
    let raf = 0;
    let px = -9999;
    let py = -9999;

    const tick = () => {
      let active = false;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const target = Math.pow(clamp(1 - d / radius), 1.5);
        const prev = current[i] ?? 0;
        const next = lerp(prev, target, 0.16);
        current[i] = next;
        if (Math.abs(next - target) > 0.003 || target > 0.003) active = true;
        if (Math.abs(next - prev) > 0.0015) el.style.setProperty("--k", next.toFixed(3));
      });
      raf = active ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      if (!visible) return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) els = Array.from(root.querySelectorAll<HTMLElement>(selector));
    });
    io.observe(root);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [ref, selector, radius]);
}
