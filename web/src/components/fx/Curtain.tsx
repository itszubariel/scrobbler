import { useEffect, useState } from "react";
import { Equalizer } from "./Equalizer";

export function Curtain({ onDone }: { onDone?: () => void }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setGone(true);
      onDone?.();
    }, 2200);
    return () => window.clearTimeout(id);
  }, [onDone]);

  if (gone) return null;
  return (
    <div className="hx-curtain" aria-hidden="true">
      <div className="hx-curtain__panel hx-curtain__panel--a" />
      <div className="hx-curtain__panel hx-curtain__panel--b" />
      <div className="hx-curtain__mark">
        <Equalizer bars={5} />
      </div>
    </div>
  );
}
