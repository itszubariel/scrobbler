const bars = [38, 62, 28, 80, 50, 70, 34, 58];

export function Art({ p, className = "" }: { p: number; className?: string }) {
  return (
    <div className={`hx-art ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {p === 1 ? (
          <>
            <rect width="100" height="100" className="f3" />
            {[48, 40, 32, 24].map((r, i) => (
              <circle key={r} cx="50" cy="50" r={r} className={i % 2 ? "f3" : "f1"} />
            ))}
            <circle cx="50" cy="50" r="12" className="f4" />
            <circle cx="50" cy="50" r="4" className="f2" />
          </>
        ) : null}
        {p === 2 ? (
          <>
            <rect width="100" height="100" className="f1" />
            <polygon points="0,0 100,0 50,50" className="f4" />
            <polygon points="0,100 100,100 50,50" className="f2" />
            <polygon points="0,0 0,100 50,50" className="f3" />
          </>
        ) : null}
        {p === 3 ? (
          <>
            <rect width="100" height="100" className="f4" />
            {[-60, -30, 0, 30, 60, 90].map((x) => (
              <polygon key={x} points={`${x},100 ${x + 15},100 ${x + 115},0 ${x + 100},0`} className="f1" />
            ))}
          </>
        ) : null}
        {p === 4 ? (
          <>
            <rect width="100" height="100" className="f2" />
            <circle cx="64" cy="36" r="26" className="f4" />
            <circle cx="30" cy="74" r="16" className="f1" />
            <circle cx="30" cy="74" r="6" className="f2" />
          </>
        ) : null}
        {p === 5 ? (
          <>
            <rect width="100" height="100" className="f1" />
            {bars.map((h, i) => (
              <rect
                key={i}
                x={8 + i * 11}
                y={92 - h}
                width="7"
                height={h}
                rx="3.5"
                className={i % 2 ? "f4" : "f3"}
                style={{ "--i": i } as React.CSSProperties}
              />
            ))}
          </>
        ) : null}
        {p === 6 ? (
          <>
            <rect width="50" height="100" className="f1" />
            <rect x="50" width="50" height="100" className="f3" />
            <circle cx="50" cy="50" r="26" className="f4" />
            <circle cx="50" cy="50" r="26" className="s2" />
            <circle cx="50" cy="50" r="6" className="f2" />
          </>
        ) : null}
        {p === 7 ? (
          <>
            <rect width="100" height="100" className="f2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M0 ${14 + i * 18} Q 12.5 ${i % 2 ? 2 + i * 18 : 26 + i * 18} 25 ${14 + i * 18} T 50 ${14 + i * 18} T 75 ${14 + i * 18} T 100 ${14 + i * 18}`}
                className={i % 2 ? "k4" : "k1"}
              />
            ))}
          </>
        ) : null}
        {p === 8 ? (
          <>
            <rect width="100" height="100" className="f4" />
            {[90, 70, 50, 30].map((r, i) => (
              <circle key={r} cx="0" cy="100" r={r} className={i % 2 ? "f4" : "f1"} />
            ))}
            <circle cx="78" cy="26" r="10" className="f2" />
          </>
        ) : null}
      </svg>
    </div>
  );
}

export function Note({
  kind = 0,
  className = "",
  style,
}: {
  kind?: number;
  className?: string;
  style?: Record<string, string | number>;
}) {
  return (
    <svg className={className} style={style as React.CSSProperties} viewBox="0 0 24 28" aria-hidden="true">
      {kind % 2 === 0 ? (
        <path d="M17 1v16.2A4.5 4.5 0 1 1 14 13V6.6l-7 1.6v11A4.5 4.5 0 1 1 4 15V4.4z" />
      ) : (
        <path d="M9 2h13v14.2A4.5 4.5 0 1 1 19 12V6.5H12v11.7A4.5 4.5 0 1 1 9 14z" />
      )}
    </svg>
  );
}
