import { useEffect, useRef } from "react";

// A brass ring that trails the real cursor and opens over anything clickable.
// The system cursor stays, so nobody loses track of the pointer.
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ring.current;
    const usable =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!element || !usable) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let scale = 1;
    let targetScale = 1;
    let started = false;

    const tick = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      scale += (targetScale - scale) * 0.18;
      element.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      const settled =
        Math.abs(targetX - x) + Math.abs(targetY - y) < 0.2 && Math.abs(targetScale - scale) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      targetScale = target?.closest("a, button, summary, [role=button]") ? 1.8 : 1;
      if (!started) {
        started = true;
        x = targetX;
        y = targetY;
      }
      element.style.opacity = target?.closest("input, dialog") ? "0" : "1";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      element.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ring} aria-hidden="true" className="cursor-ring" />;
}
