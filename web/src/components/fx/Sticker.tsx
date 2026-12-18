export function Sticker() {
  return (
    <svg className="hx-sticker" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="58" className="hx-sticker__bg" />
      <defs>
        <path id="ring" d="M60,60 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" />
      </defs>
      <g className="hx-sticker__spin">
        <text className="hx-sticker__text">
          <textPath href="#ring" startOffset="0">
            scrobble · compare · discover · 
          </textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="9" className="hx-sticker__dot" />
    </svg>
  );
}
