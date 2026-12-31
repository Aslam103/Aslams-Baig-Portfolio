import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Hand } from "lucide-react";
import { capitalEmblem, groupCompanies } from "@/data/group";

const COUNT = groupCompanies.length;
const TILT = 0.5;
const DISC = 17; // per cent of the globe's box
const TURN = Math.PI * 2;

// Three belts around the globe. At this tilt every logo that passes in front
// goes above or below the emblem in the middle, never across it.
const BELTS = [
  { y: 0, count: 8 },
  { y: -0.76, count: 4 },
  { y: 0.92, count: 3 },
];
const POINTS = BELTS.flatMap(({ y, count }, belt) =>
  Array.from({ length: count }, (_, index) => ({
    y,
    ring: Math.sqrt(1 - y * y),
    angle: ((index + belt * 0.35) / count) * TURN,
  })),
);

function place(index: number, spin: number, spread: number) {
  const point = POINTS[index]!;
  const x = Math.sin(point.angle + spin) * point.ring;
  const depth = Math.cos(point.angle + spin) * point.ring;
  const y = point.y * Math.cos(TILT) - depth * Math.sin(TILT);
  const z = point.y * Math.sin(TILT) + depth * Math.cos(TILT);
  const scale = 0.78 + 0.3 * z;
  return { x: 50 + x * 40 * spread, y: 50 + y * 40 * spread, z, scale };
}

/** The spin that brings a company to the front, by the shorter way round. */
function spinTo(index: number, from: number) {
  const target = -POINTS[index]!.angle;
  return target + Math.round((from - target) / TURN) * TURN;
}

export function GroupMap() {
  const [chosen, setChosen] = useState(0);
  const [picked, setPicked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const discs = useRef<(HTMLButtonElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  // Read by the drawing loop, so changing it must not render.
  const globe = useRef({ spin: 0, target: null as number | null, dragX: null as number | null, held: false, moved: false });
  const company = groupCompanies[chosen]!;

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = globe.current;
    let frame = 0;
    let last = 0;
    let arrived = still ? 1 : 0;
    let front = -1;

    const draw = () => {
      // The logos fly in from far outside and settle on the globe.
      const spread = 1 + 2.4 * (1 - arrived) ** 3;
      let nearest = 0;
      let best = -2;
      for (let index = 0; index < COUNT; index++) {
        const at = place(index, state.spin, spread);
        const disc = discs.current[index];
        if (disc) {
          disc.style.left = `${at.x}%`;
          disc.style.top = `${at.y}%`;
          disc.style.transform = `translate(-50%, -50%) scale(${at.scale})`;
          disc.style.zIndex = String(Math.round(at.z * 100) + 100);
          disc.style.opacity = String(Math.min(1, arrived * 2) * (0.72 + 0.28 * Math.min(1, Math.max(0, at.z + 0.6))));
        }
        const line = lines.current[index];
        line?.setAttribute("x2", String(at.x));
        line?.setAttribute("y2", String(at.y));
        // In front, and near the middle of the view.
        const closeness = at.z - Math.abs(at.y - 50) / 200;
        if (closeness > best) {
          best = closeness;
          nearest = index;
        }
      }
      if (state.target === null && nearest !== front) {
        front = nearest;
        setChosen(nearest);
      }
    };

    const step = (now: number) => {
      const passed = Math.min(50, now - (last || now));
      last = now;
      arrived = Math.min(1, arrived + passed / 1500);
      if (state.target !== null) state.spin += (state.target - state.spin) * Math.min(1, passed / 160);
      else if (state.dragX === null && !state.held) state.spin += passed * 0.00028;
      draw();
      frame = requestAnimationFrame(step);
    };

    draw();
    const seen = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry?.isIntersecting) frame = requestAnimationFrame(still ? draw : step);
      },
      { threshold: 0.15 },
    );
    seen.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, []);

  const choose = (index: number) => {
    if (globe.current.moved) return;
    globe.current.target = spinTo(index, globe.current.spin);
    setPicked(true);
    setChosen(index);
  };

  const onDown = (event: PointerEvent) => {
    globe.current.dragX = event.clientX;
    globe.current.moved = false;
  };
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = globe.current;
    if (state.dragX === null) return;
    const distance = event.clientX - state.dragX;
    if (!state.moved && Math.abs(distance) < 6) return;
    if (!state.moved) event.currentTarget.setPointerCapture(event.pointerId);
    state.moved = true;
    state.target = null;
    state.dragX = event.clientX;
    state.spin += (distance / event.currentTarget.clientWidth) * 3.2;
    setPicked(false);
  };
  const onUp = () => {
    globe.current.dragX = null;
    // The click that ends a drag comes first and is ignored; later ones count.
    window.setTimeout(() => {
      globe.current.moved = false;
    });
  };

  return (
    <div role="group" aria-label="The companies of the Capital Group">
      <div
        ref={box}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={(event) => {
          globe.current.held = event.pointerType === "mouse";
        }}
        onPointerLeave={() => {
          globe.current.held = false;
        }}
        onFocus={() => {
          globe.current.held = true;
        }}
        onBlur={() => {
          globe.current.held = false;
        }}
        className="relative mx-auto aspect-square w-full max-w-[min(36rem,70svh)] cursor-grab touch-pan-y select-none active:cursor-grabbing max-sm:max-w-none"
      >
        <span aria-hidden="true" className="globe-shade" />
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          {[40, 26, 11].map((radius) => (
            <ellipse key={radius} cx={50} cy={50} rx={radius} ry={40} className="fill-none stroke-band-ink-2/25" strokeWidth={0.2} />
          ))}
          <ellipse cx={50} cy={50} rx={40} ry={40 * Math.sin(TILT)} className="fill-none stroke-band-ink-2/25" strokeWidth={0.2} />
          {groupCompanies.map((item, index) => (
            <line
              key={item.name}
              ref={(node) => {
                lines.current[index] = node;
              }}
              x1={50}
              y1={50}
              strokeWidth={index === chosen ? 0.6 : 0.2}
              className={index === chosen ? "stroke-brass" : "stroke-band-ink-2/40"}
            />
          ))}
        </svg>
        <span className="metal-frame absolute left-1/2 top-1/2 z-[100] size-[21%] -translate-x-1/2 -translate-y-1/2 rounded-full">
          <span className="grid size-full place-items-center rounded-full bg-(--plate)">
            <img src={capitalEmblem} alt="Capital" draggable={false} className="max-h-[70%] max-w-[76%] object-contain" />
          </span>
        </span>
        {groupCompanies.map((item, index) => (
          <button
            key={item.name}
            ref={(node) => {
              discs.current[index] = node;
            }}
            type="button"
            aria-pressed={index === chosen}
            aria-label={`${item.name}: ${item.field}`}
            onClick={() => choose(index)}
            className="logo-disc focus-mark absolute grid cursor-pointer place-items-center rounded-full bg-(--plate)"
            style={{ width: `${DISC}%`, height: `${DISC}%` }}
          >
            <img src={item.logo} alt="" draggable={false} className="max-h-[66%] max-w-[72%] object-contain" />
          </button>
        ))}
      </div>
      <p className="mt-1 flex items-center justify-center gap-2 text-sm text-band-ink-2">
        <Hand className="size-4" aria-hidden />
        Drag to spin, tap a logo to stop on it
      </p>
      <div className="mt-3 min-h-28" aria-live={picked ? "polite" : "off"}>
        <div key={company.name} className="pop-card map-card mx-auto flex max-w-[30rem] items-center gap-5 px-5 py-4">
          <span className="grid size-20 shrink-0 place-items-center rounded-md bg-(--plate) p-2">
            <img src={company.logo} alt="" className="max-h-full max-w-full object-contain" />
          </span>
          <p>
            <span className="block font-display text-2xl font-medium leading-tight">{company.name}</span>
            <span className="mt-1 block text-band-ink-2">{company.field}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
