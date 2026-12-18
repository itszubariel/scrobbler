import { Community } from "../components/home/Community";
import { Cta } from "../components/home/Cta";
import { Demo } from "../components/home/Demo";
import { Faq } from "../components/home/Faq";
import { Hero } from "../components/home/Hero";
import { Marquee } from "../components/home/Marquee";
import { Numbers } from "../components/home/Numbers";
import { Reference } from "../components/home/Reference";
import { MiniPlayer } from "../components/fx/MiniPlayer";
import { Wave } from "../components/fx/Wave";
import { usePageTitle } from "../hooks/usePageTitle";

export function Home() {
  usePageTitle("scrobbler: your music, shared");
  return (
    <main id="main">
      <Hero />
      <Marquee />
      <Demo />
      <Numbers />
      <Reference />
      <Community />
      <Wave />
      <Faq />
      <Cta />
      <MiniPlayer />
    </main>
  );
}
