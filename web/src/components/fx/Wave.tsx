import { useRef } from "react";
import { useProximity } from "../../hooks/useProximity";

const COUNT = 80;

export function Wave() {
  const ref = useRef<HTMLDivElement>(null);
  useProximity(ref, "i", 150);
  return (
    <div className="hx-wave" ref={ref} aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <i
          key={i}
          style={
            {
              "--i": i,
              "--h": (0.22 + 0.78 * Math.abs(Math.sin(i * 0.71) * Math.cos(i * 0.23))).toFixed(2),
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
