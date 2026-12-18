import { useRef } from "react";
import type { ReactNode, PointerEvent } from "react";
import { clamp, finePointer, reduced } from "../../lib/motion";

interface Props {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: React.CSSProperties;
  "data-side"?: string;
}

export function Tilt({ children, className, max = 6, style, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;
    const r = el.getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5;
    const y = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
    el.style.setProperty("--rx", `${(-y * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
  };

  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} className={className} style={style} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </div>
  );
}
