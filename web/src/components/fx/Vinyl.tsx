export function Vinyl({ className = "", logo = false }: { className?: string; logo?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" className="v-disc" />
      {[88, 78, 68, 58, 48].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} className="v-groove" />
      ))}
      <circle cx="100" cy="100" r="34" className="v-label" />
      {logo ? (
        <>
          <clipPath id="vl">
            <circle cx="100" cy="100" r="30" />
          </clipPath>
          <image href="/assets/images/scrobbler_logo-winter.png" x="70" y="70" width="60" height="60" clipPath="url(#vl)" />
        </>
      ) : (
        <circle cx="100" cy="100" r="14" className="v-dot" />
      )}
      <circle cx="100" cy="100" r="4" className="v-hole" />
    </svg>
  );
}
