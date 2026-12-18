import { Fragment } from "react";
import { useInView } from "../../hooks/useInView";
import { useProximity } from "../../hooks/useProximity";

interface Props {
  text: string;
  className?: string;
  delay?: number;
  kinetic?: boolean;
}

export function SplitText({ text, className = "", delay = 0, kinetic = false }: Props) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.3);
  useProximity(ref, kinetic ? ".hx-kch" : ".hx-none", 240);
  const words = text.split(" ");
  return (
    <span
      ref={ref}
      className={`hx-split ${seen ? "in" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` } as React.CSSProperties}
    >
      <span className="sr">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="hx-split__w" aria-hidden="true">
            <span className="hx-split__i" style={{ "--i": i } as React.CSSProperties}>
              {kinetic
                ? Array.from(w).map((c, j) => (
                    <span key={j} className="hx-kch">
                      {c}
                    </span>
                  ))
                : w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
