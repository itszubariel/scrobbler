import { Link } from "react-router-dom";
import { Notes } from "../components/fx/Notes";
import { SplitText } from "../components/fx/SplitText";
import { Magnetic } from "../components/fx/Magnetic";
import { Vinyl } from "../components/fx/Vinyl";
import { useIntroDelay } from "../hooks/useIntro";
import { usePageTitle } from "../hooks/usePageTitle";

export function NotFound() {
  usePageTitle("page not found · scrobbler");
  const delay = useIntroDelay();
  return (
    <main id="main" className="pg pg-lost">
      <Notes />
      <div className="wrap pg-lost__in">
        <div className="pg-lost__num" aria-hidden="true">
          <span>4</span>
          <Vinyl className="pg-lost__disc" />
          <span>4</span>
        </div>
        <h1 className="pg-title pg-title--md">
          <SplitText text="this track isn’t in the library" kinetic delay={delay} />
        </h1>
        <p className="pg-sub">The page was moved or removed, or the link is off. Head back and keep the music going.</p>
        <div className="hx-actions pg-lost__act">
          <Magnetic>
            <Link className="btn" to="/">
              go home
            </Link>
          </Magnetic>
          <Magnetic>
            <Link className="btn btn--ghost" to="/status">
              check status
            </Link>
          </Magnetic>
        </div>
      </div>
    </main>
  );
}
