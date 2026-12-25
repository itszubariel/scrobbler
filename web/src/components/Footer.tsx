import { useRef } from "react";
import { Link } from "react-router-dom";
import { useProximity } from "../hooks/useProximity";
import { useSectionNav } from "../hooks/useSectionNav";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Footer() {
  const word = useRef<HTMLDivElement>(null);
  const section = useSectionNav();
  useProximity(word, "span", 380);
  return (
    <footer className="foot" role="contentinfo">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <strong>scrobbler</strong>
            <p>
              A social music bot for Discord. Track your listening, compare taste, and discover who knows your
              favourite artists best.
            </p>
          </div>
          <div>
            <h4>explore</h4>
            <ul>
              <li><a href="/" onClick={section("top")}>home</a></li>
              <li><a href="/#commands" onClick={section("commands")}>commands</a></li>
              <li><a href="/#reference" onClick={section("reference")}>reference</a></li>
              <li><a href="/#community" onClick={section("community")}>community</a></li>
              <li><a href="/#faq" onClick={section("faq")}>faq</a></li>
            </ul>
          </div>
          <div>
            <h4>project</h4>
            <ul>
              <li><Link to="/status">status</Link></li>
              <li><Link to="/changelog">changelog</Link></li>
              <li><Link to="/about">about</Link></li>
              <li><Link to="/legal">legal</Link></li>
              <li><a href="https://app.scrobbler.top" {...external}>dashboard</a></li>
            </ul>
          </div>
          <div>
            <h4>community</h4>
            <ul>
              <li><a href="https://discord.com/invite/hg6mtVd5Gj" {...external}>discord server</a></li>
              <li><a href="https://github.com/itszubariel/scrobbler" {...external}>github</a></li>
              <li><a href="https://github.com/itszubariel/scrobbler/issues" {...external}>report an issue</a></li>
              <li><a href="https://github.com/itszubariel/scrobbler/discussions" {...external}>discussions</a></li>
            </ul>
          </div>
        </div>
        <div className="foot__word" ref={word} aria-hidden="true">
          {Array.from("scrobbler").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        <div className="foot__base">
          <span>© 2026 scrobbler, grown at <a href="https://zerogrove.com" {...external}>Zerogrove</a></span>
          <span>made with ♥ for music lovers</span>
        </div>
      </div>
    </footer>
  );
}
