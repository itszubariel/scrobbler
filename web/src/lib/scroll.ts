import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(next: Lenis | null): void {
  lenis = next;
}

export function holdScroll(on: boolean): void {
  if (on) lenis?.stop();
  else lenis?.start();
}

function go(id: string, smooth: boolean): void {
  const el = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !el) return;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(el ?? 0, smooth ? { duration: 1.4, force: true } : { immediate: true, force: true });
    return;
  }
  const behavior = smooth ? "smooth" : "instant";
  if (el) el.scrollIntoView({ behavior, block: "start" });
  else window.scrollTo({ top: 0, behavior });
}

export const scrollToTarget = (id: string): void => go(id, true);
export const jumpToTarget = (id: string): void => go(id, false);
