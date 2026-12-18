export const reduced = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const easeOut = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);

export const fmt = (n: number): string => Math.round(n).toLocaleString("en-US");
