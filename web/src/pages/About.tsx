import { useEffect, useState } from "react";
import { PageHead } from "../components/PageHead";
import { Tilt } from "../components/fx/Tilt";
import { Wave } from "../components/fx/Wave";
import { Cta } from "../components/home/Cta";
import { usePageTitle } from "../hooks/usePageTitle";

const FALLBACK_AVATAR = "/assets/images/scrobbler_logo-winter.png";

export function About() {
  usePageTitle("about · scrobbler");
  const [rivAvatar, setRivAvatar] = useState(FALLBACK_AVATAR);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://riv.2social.top/api/riv", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("avatar");
        return r.json() as Promise<{ avatarURL?: string }>;
      })
      .then((d) => {
        if (d.avatarURL) setRivAvatar(d.avatarURL);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const team = [
    {
      name: "Zubariel",
      role: "developer at Zerogrove",
      img: "https://zubs.me/images/1pfp.jpg",
      alt: "Zubariel profile picture",
      text: "Built scrobbler from the ground up to bring Last.fm’s social music features to Discord. Passionate about music discovery and building tools that connect people through shared taste.",
    },
    {
      name: "riv.",
      role: "ex host provider",
      img: rivAvatar,
      alt: "riv. profile picture",
      text: "Provided the infrastructure that kept scrobbler running 24/7. Ensured the bot stayed fast, reliable and always available for music lovers everywhere. (now using heroku free dynos, RIP)",
    },
  ];

  return (
    <main id="main" className="pg">
      <div className="wrap">
        <PageHead title="meet the team" sub="The people behind scrobbler." art={3} />
        <div className="pg-team">
          {team.map((m, i) => (
            <div key={m.name} data-r style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              <Tilt className="pg-member" max={5}>
                <div className="pg-member__pic">
                  <i />
                  <img src={m.img} alt={m.alt} width={116} height={116} />
                </div>
                <h2>{m.name}</h2>
                <span className="pg-tag">{m.role}</span>
                <p>{m.text}</p>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
      <Wave />
      <Cta />
    </main>
  );
}
