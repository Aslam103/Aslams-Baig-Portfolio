import { useEffect, type RefObject } from "react";

// Feeds --px and --py (-1 to 1) to an element, so anything inside can turn in
// 3D towards the pointer. Without a pointer it sways slowly by itself.
export function useTilt(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = target.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let goalX = 0;
    let goalY = 0;
    let lastPointer = -Infinity;

    const tick = (now: number) => {
      if (now - lastPointer > 3500) {
        goalX = Math.sin(now / 1900) * 0.3;
        goalY = Math.cos(now / 2600) * 0.2;
      }
      x += (goalX - x) * 0.06;
      y += (goalY - y) * 0.06;
      element.style.setProperty("--px", x.toFixed(3));
      element.style.setProperty("--py", y.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      goalX = (event.clientX / window.innerWidth) * 2 - 1;
      goalY = (event.clientY / window.innerHeight) * 2 - 1;
      lastPointer = performance.now();
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(element);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [target]);
}
