import type { ReactNode } from "react";
import { useIntroDelay } from "../hooks/useIntro";
import { SplitText } from "./fx/SplitText";
import { Sleeve } from "./fx/Sleeve";

interface Props {
  title: string;
  sub?: ReactNode;
  art?: number;
}

export function PageHead({ title, sub, art = 1 }: Props) {
  const delay = useIntroDelay();
  return (
    <div className="pg-head">
      <div>
        <h1 className="pg-title">
          <SplitText text={title} kinetic delay={delay} />
        </h1>
        {sub ? <p className="pg-sub">{sub}</p> : null}
      </div>
      <Sleeve p={art} />
    </div>
  );
}
