import { useEffect, useRef } from "react";
import { finePointer, lerp, reduced } from "../../lib/motion";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let shown = false;
    let lastLabel = "";

    const loop = () => {
      x = lerp(x, tx, 0.22);
      y = lerp(y, ty, 0.22);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.classList.add("on");
        raf = requestAnimationFrame(loop);
      }
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      const text = labelled?.getAttribute("data-cursor-label") ?? "";
      if (text !== lastLabel) {
        lastLabel = text;
        if (label.current) label.current.textContent = text;
        el.classList.toggle("tagged", !!text);
      }
      el.classList.toggle("hot", !text && !!target?.closest("a, button, input, summary, [data-cursor]"));
    };

    const leave = () => el.classList.remove("on");
    const enter = () => {
      if (shown) el.classList.add("on");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hx-cursor" ref={ref} aria-hidden="true">
      <div className="hx-cursor__ring" />
      <span className="hx-cursor__label" ref={label} />
    </div>
  );
}
