import { useEffect, useState } from "react";
import { easeOut, fmt, reduced } from "../../lib/motion";

interface Props {
  text: string;
  ms?: number;
  delay?: number;
}

export function Count({ text, ms = 1100, delay = 0 }: Props) {
  const m = text.match(/^([\d,]+)(%?)$/);
  const numeric = m !== null;
  const target = m ? Number((m[1] ?? "0").replace(/,/g, "")) : 0;
  const [v, setV] = useState(numeric && !reduced() ? 0 : target);

  useEffect(() => {
    if (!numeric || reduced()) return;
    let raf = 0;
    let start = 0;
    const timer = window.setTimeout(() => {
      const step = (t: number) => {
        if (!start) start = t;
        const p = (t - start) / ms;
        setV(target * easeOut(p));
        if (p < 1) raf = requestAnimationFrame(step);
        else setV(target);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [numeric, ms, delay, target]);

  if (!m) return <>{text}</>;
  return (
    <>
      {fmt(v)}
      {m[2]}
    </>
  );
}
