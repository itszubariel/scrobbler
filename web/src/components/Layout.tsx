import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Curtain } from "./fx/Curtain";
import { reduced } from "../lib/motion";
import { IntroContext } from "../hooks/useIntro";
import { Cursor } from "./fx/Cursor";
import { ScrollBar } from "./fx/ScrollBar";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { useReveal } from "../hooks/useReveal";
import { useScrollManager } from "../hooks/useScrollManager";

let introDone = false;

export function Layout() {
  const { pathname } = useLocation();
  const [allowed] = useState(() => !introDone && !reduced());
  const [introPath] = useState(pathname);
  const [left, setLeft] = useState(false);
  if (!left && pathname !== introPath) setLeft(true);
  const intro = allowed && !left;
  useEffect(() => {
    introDone = true;
  }, []);
  useScrollManager();
  useReveal(pathname);
  return (
    <div className={intro ? "hx hx--intro" : "hx"}>
      {allowed && !left ? <Curtain /> : null}
      <ScrollBar />
      <Cursor />
      <a className="skip" href="#main">
        skip to content
      </a>
      <IntroContext.Provider value={intro}>
        <Nav />
        <Outlet />
        <Footer />
      </IntroContext.Provider>
    </div>
  );
}
