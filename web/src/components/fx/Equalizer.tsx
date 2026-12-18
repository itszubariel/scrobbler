export function Equalizer({ bars = 4 }: { bars?: number }) {
  return (
    <span className="hx-eq" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <i key={i} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </span>
  );
}
