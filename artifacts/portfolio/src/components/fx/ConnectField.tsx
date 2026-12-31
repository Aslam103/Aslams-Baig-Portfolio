import { useEffect, useRef } from "react";
import type { FieldId } from "@/data/fields";

// Words from the actual work, drifting and linking up: the "connect" in the
// headline, drawn. Labels are decorative and hidden from assistive technology.
const LABELS: { text: string; field: FieldId }[] = [
  { text: "AI", field: "technology" },
  { text: "n8n", field: "technology" },
  { text: "{ JSON }", field: "technology" },
  { text: "Python", field: "technology" },
  { text: "₹", field: "business" },
  { text: "Tally", field: "business" },
  { text: "15 companies", field: "business" },
  { text: "Excel", field: "business" },
  { text: "Interview", field: "people" },
  { text: "English", field: "people" },
  { text: "Classroom", field: "people" },
  { text: "Why?", field: "ideas" },
  { text: "History", field: "ideas" },
  { text: "Source", field: "ideas" },
];

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  field: FieldId;
  label?: (typeof LABELS)[number];
}

const FIELDS: FieldId[] = ["technology", "ideas", "business", "people"];

interface Props {
  active?: FieldId | null;
  labels?: boolean;
  /** "light" is for the page ground, "dark" for the dark bands. */
  tone?: "dark" | "light";
  className?: string;
}

export function ConnectField({ active = null, labels = true, tone = "dark", className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    const strength = tone === "dark" ? 1 : 0.7;
    const colours = {} as Record<FieldId, string>;
    let word = "";
    const readColours = () => {
      const style = getComputedStyle(document.documentElement);
      for (const field of FIELDS) {
        colours[field] = style.getPropertyValue(`--${tone === "dark" ? "lit" : "tone"}-${field}`);
      }
      word = style.getPropertyValue(tone === "dark" ? "--band-ink" : "--ink");
    };
    readColours();
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;

    const build = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(80, Math.max(34, (width * height) / 14000)));
      const named = labels ? Math.min(LABELS.length, width < 700 ? 9 : LABELS.length) : 0;
      nodes = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        size: 1.4 + Math.random() * 2.2,
        field: FIELDS[index % FIELDS.length]!,
      }));
      nodes.slice(0, named).forEach((node, index) => {
        node.label = LABELS[Math.floor((index * LABELS.length) / named)]!;
        node.field = node.label.field;
      });
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const reach = width < 700 ? 95 : 140;
      const wide = width >= 1024 && labels;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > reach) continue;
          context.strokeStyle = colours[a.field];
          context.globalAlpha = 0.5 * strength * (1 - distance / reach);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
        const toPointer = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (toPointer < 190) {
          context.strokeStyle = colours[a.field];
          context.globalAlpha = 0.7 * (1 - toPointer / 190);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      }

      for (const node of nodes) {
        const chosen = node.label && node.label.field === activeRef.current;
        // Quieter behind the headline, so the text stays easy to read.
        const quiet = wide && node.x < width * 0.5 ? 0.6 : 1;
        context.fillStyle = colours[node.field];
        context.globalAlpha = chosen ? 1 : 0.95 * strength * quiet;
        context.beginPath();
        context.arc(node.x, node.y, chosen ? 3.5 : node.size, 0, Math.PI * 2);
        context.fill();
        if (!node.label) continue;
        // The headline sits here: keep the dot, drop the word.
        if (width < 1024 && (node.y < height * 0.52 || node.y > height * 0.9)) continue;
        if (wide && node.x > width * 0.6 && node.y > height * 0.76 && node.y < height * 0.9) continue;
        if (wide && node.x < width * 0.6 && node.y > height * 0.24 && node.y < height * 0.84) continue;
        context.font = `600 ${chosen ? 17 : 14}px "Hanken Grotesk", sans-serif`;
        context.fillStyle = chosen ? colours[node.field] : word;
        context.globalAlpha = chosen ? 1 : 0.6 * strength * quiet;
        context.fillText(node.label.text, node.x + 9, node.y + 5);
      }
    };

    const step = () => {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -20) node.x = width + 10;
        if (node.x > width + 20) node.x = -10;
        if (node.y < -20) node.y = height + 10;
        if (node.y > height + 20) node.y = -10;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (still) draw();
      else if (visible && !document.hidden) frame = requestAnimationFrame(step);
    };

    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const resize = new ResizeObserver(() => {
      build();
      update();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      update();
    });
    const themed = new MutationObserver(() => {
      readColours();
      if (still) draw();
    });
    themed.observe(document.documentElement, { attributeFilter: ["data-theme", "data-palette"] });
    resize.observe(canvas);
    seen.observe(canvas);
    document.addEventListener("visibilitychange", update);
    if (!still) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      themed.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [labels, tone]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
