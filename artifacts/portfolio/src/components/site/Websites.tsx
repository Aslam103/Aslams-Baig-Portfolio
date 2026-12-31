import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { ConnectField } from "@/components/fx/ConnectField";
import { Modal } from "@/components/fx/Modal";
import { useTilt } from "@/components/fx/useTilt";
import { companyPages as pages } from "@/data/companyPages";

const TURN_EVERY = 3800;
const count = pages.length;

// How many places a screen is from the front, going the short way round.
const distance = (index: number, front: number) => {
  const steps = (index - front + count) % count;
  return steps > count / 2 ? steps - count : steps;
};

export function Websites() {
  const section = useRef<HTMLElement>(null);
  const swipe = useRef(0);
  const [front, setFront] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  useTilt(section);
  const step = (by: number) => setFront((now) => (now + by + count) % count);
  const shown = pages[front]!;

  useEffect(() => {
    if (!section.current) return;
    const seen = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.3 });
    seen.observe(section.current);
    return () => seen.disconnect();
  }, []);

  const turning = playing && visible && !held && !open;
  useEffect(() => {
    if (!turning) return;
    const timer = window.setTimeout(() => setFront((now) => (now + 1) % count), TURN_EVERY);
    return () => window.clearTimeout(timer);
  }, [turning, front]);

  const controls = (
    <>
      <button type="button" className="btn btn-glass size-12 p-0" onClick={() => step(-1)} aria-label="Previous website">
        <ArrowLeft className="size-5" aria-hidden />
      </button>
      <button type="button" className="btn btn-glass size-12 p-0" onClick={() => step(1)} aria-label="Next website">
        <ArrowRight className="size-5" aria-hidden />
      </button>
    </>
  );

  return (
    <section
      ref={section}
      id="websites"
      className="section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)]"
      aria-labelledby="websites-title"
    >
      <div className="hero-ground absolute inset-0 -z-10 opacity-60" />
      <ConnectField labels={false} className="-z-10" />
      <div className="shell">
        <h2 id="websites-title" className="section-title">
          Website work
        </h2>
        <p className="mt-3 text-lg text-band-ink-2">Pages for the Capital Group companies on 1909.co.in.</p>
      </div>
      <ul
        className="screens mt-8"
        onPointerEnter={(event) => setHeld(event.pointerType === "mouse")}
        onPointerLeave={() => setHeld(false)}
        onTouchStart={(event) => (swipe.current = event.touches[0]?.clientX ?? 0)}
        onTouchEnd={(event) => {
          const moved = (event.changedTouches[0]?.clientX ?? 0) - swipe.current;
          if (Math.abs(moved) > 40) step(moved > 0 ? -1 : 1);
        }}
      >
        {pages.map((item, index) => {
          const at = distance(index, front);
          return (
            <li
              key={item.name + item.shows}
              data-front={at === 0}
              data-gone={Math.abs(at) > 2}
              style={{ "--at": at } as CSSProperties}
            >
              <button
                type="button"
                onClick={() => (at === 0 ? setOpen(true) : setFront(index))}
                aria-haspopup={at === 0 ? "dialog" : undefined}
                aria-label={`${at === 0 ? "Enlarge" : "Show"}: ${item.name}, ${item.shows}`}
                className="metal-frame focus-mark block w-full cursor-pointer"
              >
                <img
                  src={item.image}
                  alt=""
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-[calc(0.5rem-2px)] object-cover object-top"
                />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="shell mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <p className="flex min-w-64 items-center gap-3" aria-live={turning ? "off" : "polite"}>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white p-1.5">
            <img src={shown.logo} alt="" className="max-h-full max-w-full object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold">{shown.name}</span>
            <span className="text-band-ink-2">{shown.shows}</span>
          </span>
        </p>
        <div className="flex gap-2">
          {controls}
          <button
            type="button"
            className="btn btn-glass size-12 p-0"
            onClick={() => setPlaying((now) => !now)}
            aria-label={playing ? "Stop turning" : "Start turning"}
          >
            {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
          </button>
        </div>
        <a className="btn btn-brass" href={shown.url} target="_blank" rel="noreferrer">
          Open this page
        </a>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} label="Website screens" wide>
        <h2 className="pr-12 font-display text-2xl font-medium leading-tight">
          {shown.name}: {shown.shows}
        </h2>
        <img
          key={shown.image}
          src={shown.image}
          alt={`${shown.name} page on 1909.co.in`}
          width={1200}
          height={750}
          className="popup-item mt-5 w-full rounded-md"
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {controls}
          <a className="btn btn-brass" href={shown.url} target="_blank" rel="noreferrer">
            Open this page
          </a>
        </div>
      </Modal>
    </section>
  );
}
