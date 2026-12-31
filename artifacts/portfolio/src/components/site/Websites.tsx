import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ConnectField } from "@/components/fx/ConnectField";
import { Modal } from "@/components/fx/Modal";
import { useTilt } from "@/components/fx/useTilt";
import finder from "@/assets/work/1909-finder.webp";
import wheel from "@/assets/work/1909-wheel.webp";
import wheelDark from "@/assets/work/1909-wheel-dark.webp";

const screens = [
  { image: wheelDark, title: "Company wheel, dark theme" },
  { image: finder, title: "Find a service by what you need" },
  { image: wheel, title: "Company wheel, light theme" },
];

export function Websites() {
  const section = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useTilt(section);
  const shown = open === null ? null : screens[open];
  const step = (by: number) => setOpen((now) => ((now ?? 0) + by + screens.length) % screens.length);

  return (
    <section
      ref={section}
      id="websites"
      className="section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)]"
      aria-labelledby="websites-title"
    >
      <div className="hero-ground absolute inset-0 -z-10 opacity-60" />
      <ConnectField labels={false} className="-z-10" />
      <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 id="websites-title" className="section-title">
            Website work
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-band-ink-2">
            1909.co.in, the public website of the Capital Group: 15 businesses in one place.
          </p>
          <a className="btn btn-brass mt-6" href="https://1909.co.in" target="_blank" rel="noreferrer">
            Visit 1909.co.in
          </a>
        </div>
        <ul className="screens lg:col-span-8">
          {screens.map((screen, index) => (
            <li key={screen.title}>
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-haspopup="dialog"
                aria-label={`Enlarge: ${screen.title}`}
                className="metal-frame focus-mark block w-full cursor-pointer"
              >
                <img
                  src={screen.image}
                  alt=""
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-[calc(0.5rem-2px)] object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Modal open={shown !== null} onClose={() => setOpen(null)} label="Website screens" wide>
        {shown && (
          <>
            <h2 className="pr-12 font-display text-2xl font-medium leading-tight">{shown.title}</h2>
            <img
              key={shown.title}
              src={shown.image}
              alt={`1909.co.in: ${shown.title}`}
              width={1280}
              height={800}
              className="popup-item mt-6 w-full rounded-md"
            />
            <div className="mt-5 flex justify-between gap-3">
              <button type="button" className="btn btn-glass" onClick={() => step(-1)}>
                <ArrowLeft className="size-5" aria-hidden />
                Previous
              </button>
              <button type="button" className="btn btn-glass" onClick={() => step(1)}>
                Next
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </>
        )}
      </Modal>
    </section>
  );
}
