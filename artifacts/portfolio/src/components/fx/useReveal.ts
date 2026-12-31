import { useEffect } from "react";

// Marks below-the-fold elements as waiting and lets them settle in once. If this
// never runs, nothing is hidden. Attributes, not classes: React owns the classes.
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute("data-waiting");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const element of elements) {
      element.setAttribute("data-waiting", "");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of elements) element.removeAttribute("data-waiting");
    };
  }, []);
}
