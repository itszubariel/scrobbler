import { Link } from "react-router-dom";
import { Vinyl } from "../fx/Vinyl";
import { Equalizer } from "../fx/Equalizer";
import { Magnetic } from "../fx/Magnetic";
import { SplitText } from "../fx/SplitText";

export function Cta() {
  return (
    <section className="wrap hx-ctawrap">
      <div className="hx-cta">
        <Vinyl className="hx-cta__vinyl" />
        <h2>
          <SplitText text="your server, now with a soundtrack." kinetic />
        </h2>
        <p>It takes one click to add and one command to link. Free, always.</p>
        <div className="hx-actions">
          <Magnetic>
            <Link className="btn" to="/invite">
              add to discord
            </Link>
          </Magnetic>
          <Magnetic>
            <a className="btn btn--ghost" href="https://discord.com/invite/hg6mtVd5Gj" target="_blank" rel="noopener noreferrer">
              join the community
            </a>
          </Magnetic>
        </div>
        <div className="hx-cta__eq" aria-hidden="true">
          <Equalizer bars={28} />
        </div>
      </div>
    </section>
  );
}
