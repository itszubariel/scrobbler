import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSectionNav } from "../hooks/useSectionNav";
import { toggleTheme } from "../hooks/useTheme";
import { holdScroll } from "../lib/scroll";
import { MenuIcon, MoonIcon, SunIcon } from "./Icons";

const sections = [
  { id: "top", label: "home" },
  { id: "commands", label: "commands" },
  { id: "reference", label: "reference" },
  { id: "community", label: "community" },
  { id: "faq", label: "faq" },
];

const pages = [
  { to: "/", label: "home", end: true },
  { to: "/about", label: "about" },
  { to: "/changelog", label: "changelog" },
  { to: "/status", label: "status" },
  { to: "/legal", label: "legal" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const section = useSectionNav();
  const onHome = pathname === "/";
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    holdScroll(open);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      holdScroll(false);
    };
  }, [open]);

  const links = (after?: () => void) =>
    onHome
      ? sections.map((s) => (
          <a key={s.id} href={s.id === "top" ? "/" : `/#${s.id}`} onClick={section(s.id, after)}>
            {s.label}
          </a>
        ))
      : pages.map((p) => (
          <NavLink key={p.to} to={p.to} end={p.end} onClick={after}>
            {p.label}
          </NavLink>
        ));

  return (
    <>
      <header className="nav" role="banner">
        <Link className="nav__mark" to="/" aria-label="scrobbler home">
          <img src="/assets/images/scrobbler_logo.png" alt="" width={28} height={28} />
          scrobbler
        </Link>
        <nav className="nav__links" aria-label="Main">
          {links()}
        </nav>
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
          <MoonIcon />
          <SunIcon />
        </button>
        <Link className="btn btn--sm" to="/invite">
          add to discord
        </Link>
        <button
          className="icon-btn nav__burger"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="sheet"
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon />
        </button>
      </header>
      <div className={open ? "sheet open" : "sheet"} id="sheet">
        {links(close)}
        <Link to="/invite" onClick={close}>
          add to discord
        </Link>
      </div>
    </>
  );
}
