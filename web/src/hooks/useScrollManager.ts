import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollManager(): void {
  const { pathname, hash, state } = useLocation();
  const target = (state as { scrollTo?: string } | null)?.scrollTo;
  useEffect(() => {
    const id = window.setTimeout(
      () => {
        if (target) {
          if (target === "top" || document.getElementById(target)) {
            if (target === "top") window.scrollTo(0, 0);
            else document.getElementById(target)?.scrollIntoView({ behavior: "instant", block: "start" });
            return;
          }
        }
        if (hash) {
          const el = document.getElementById(decodeURIComponent(hash.slice(1)));
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        window.scrollTo(0, 0);
      },
      target ? 80 : 0,
    );
    return () => window.clearTimeout(id);
  }, [pathname, hash, target]);
}
