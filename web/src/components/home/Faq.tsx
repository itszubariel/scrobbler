import { useState } from "react";
import { Link } from "react-router-dom";
import type { FaqItem } from "../../data/home";
import { SplitText } from "../fx/SplitText";

const items: FaqItem[] = [
  {
    q: "What is scrobbler?",
    a: "scrobbler is a Discord bot that connects to Last.fm to bring social music features to your server. Track what you’re listening to, compare taste with friends, see who knows an artist best, and more, all through slash commands.",
  },
  {
    q: "How do I set it up?",
    a: (
      <>
        Add scrobbler to your server with the “add to discord” button, then run <code>/link</code> and enter your
        Last.fm username. That’s it, every command works straight away.
      </>
    ),
  },
  {
    q: "Is it free?",
    a: "Yes, completely. All 40+ commands are available to every user with no paywalls, premium tiers or usage limits.",
  },
  {
    q: "What is Last.fm?",
    a: "Last.fm is a music tracking service that records (“scrobbles”) every song you listen to across Spotify, Apple Music and more. scrobbler uses your Last.fm data to power its commands, so you’ll need a free Last.fm account.",
  },
  {
    q: "Can I use it in multiple servers?",
    a: (
      <>
        Yes. Your Last.fm account is linked to your Discord account, so your data follows you into every server
        scrobbler is in. Server features like <code>/wk</code> reflect each server’s members independently.
      </>
    ),
  },
  {
    q: "How do I get support?",
    a: (
      <>
        Open an issue on{" "}
        <a href="https://github.com/itszubariel/scrobbler" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{" "}
        or check the <Link to="/status">status page</Link> if something seems broken. We aim to respond quickly.
      </>
    ),
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="hx-sec" id="faq">
      <div className="wrap">
        <div className="hx-head">
          <h2 className="hx-h2">
            <SplitText text="common questions" kinetic />
          </h2>
        </div>
        <div className="hx-faq">
          {items.map((item, i) => {
            const on = open === i;
            return (
              <div className="hx-faq__item" data-open={on} key={item.q}>
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div className="hx-faq__panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
