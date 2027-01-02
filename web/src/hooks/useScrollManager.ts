import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { jumpToTarget, scrollToTarget } from "../lib/scroll";

export function useScrollManager(): void {
  const { pathname, hash, state } = useLocation();
  const target = (state as { scrollTo?: string } | null)?.scrollTo;
  useEffect(() => {
    const id = window.setTimeout(
      () => {
        if (target) {
          if (target === "top" || document.getElementById(target)) {
            jumpToTarget(target);
            return;
          }
        }
        if (hash) {
          const id = decodeURIComponent(hash.slice(1));
          if (document.getElementById(id)) {
            scrollToTarget(id);
            return;
          }
        }
        jumpToTarget("top");
      },
      target ? 80 : 0,
    );
    return () => window.clearTimeout(id);
  }, [pathname, hash, target]);
}
