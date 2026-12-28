import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollToTop() {
  const { pathname, search } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const raf = window.requestAnimationFrame(() => {
      try {
        ScrollTrigger.refresh();
      } catch {
        // Ignore refresh if no active triggers
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname, search]);

  return null;
}
