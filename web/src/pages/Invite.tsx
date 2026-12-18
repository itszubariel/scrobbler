import { useEffect } from "react";
import { Equalizer } from "../components/fx/Equalizer";
import { Notes } from "../components/fx/Notes";
import { SplitText } from "../components/fx/SplitText";
import { Vinyl } from "../components/fx/Vinyl";
import { usePageTitle } from "../hooks/usePageTitle";

const INVITE_URL =
  "https://discord.com/oauth2/authorize?client_id=1493297305275863120&permissions=2147600384&integration_type=0&scope=bot+applications.commands";

export function Invite() {
  usePageTitle("add scrobbler · scrobbler");

  useEffect(() => {
    const id = window.setTimeout(() => {
      window.location.href = INVITE_URL;
    }, 1800);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <main id="main" className="hx pg pg-go">
      <Notes />
      <div className="pg-go__in">
        <Vinyl className="pg-go__disc" logo />
        <h1 className="pg-title pg-title--md">
          <SplitText text="adding scrobbler to your server" kinetic />
        </h1>
        <div className="pg-go__bar" aria-hidden="true">
          <i />
        </div>
        <Equalizer bars={7} />
        <p className="pg-sub">
          Taking you to Discord…
          <br />
          Not redirected? <a href={INVITE_URL}>Open the invite</a>.
        </p>
      </div>
    </main>
  );
}
