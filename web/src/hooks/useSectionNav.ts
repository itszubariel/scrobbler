import type { MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { scrollToTarget } from "../lib/scroll";

export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (id: string, after?: () => void) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    after?.();
    if (pathname === "/") scrollToTarget(id);
    else navigate("/", { state: { scrollTo: id } });
  };
}
