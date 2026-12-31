import { useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import { ConnectField } from "@/components/fx/ConnectField";
import { Modal } from "@/components/fx/Modal";
import { Name3D } from "@/components/fx/Name3D";
import { PopOut, type PopOutCard } from "@/components/fx/PopOut";
import { useTilt } from "@/components/fx/useTilt";
import { fields, work, type Field, type FieldId } from "@/data/fields";
import { personalInfo } from "@/data/personalInfo";
import portraitLarge from "@/assets/portrait-900.webp";
import portraitSmall from "@/assets/portrait-560.webp";

const ABOUT_ME: PopOutCard[] = [
  { title: "I coordinate", detail: "Across approximately 15 companies in the Capital Group" },
  { title: "I teach", detail: "English, interviews, technology and accounting" },
  { title: "I speak", detail: personalInfo.languages.join(", ") },
];

const workIn = (field: FieldId) => work.filter((item) => item.fields.includes(field));

export function Hero({ onSelect }: { onSelect: (field: FieldId) => void }) {
  const [active, setActive] = useState<FieldId | "me" | null>(null);
  const [from, setFrom] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState<Field | null>(null);
  const section = useRef<HTMLElement>(null);
  useTilt(section);

  const show = (id: FieldId | "me") => (event: SyntheticEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const pointer = event.nativeEvent instanceof PointerEvent ? event.nativeEvent : null;
    setFrom({
      x: pointer?.clientX ?? box.left + box.width / 2,
      y: pointer?.clientY ?? box.top + box.height / 2,
    });
    setActive(id);
  };
  const hide = () => setActive(null);

  const cards = active === "me" ? ABOUT_ME : active ? workIn(active).slice(0, 3) : [];

  return (
    <section
      ref={section}
      id="top"
      className="relative isolate overflow-clip bg-band pt-[4.5rem] text-band-ink [--focus:var(--band-ink)]"
    >
      <div className="hero-ground absolute inset-0 -z-10" />
      <ConnectField active={active === "me" ? null : active} className="-z-10" />

      <div className="hero-leave shell grid grid-cols-1 items-center gap-10 py-10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-12 lg:py-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:gap-24">
        <div className="flex flex-col gap-7">
          <h1 className="font-display font-medium tracking-[-0.03em]">
            <span className="sr-only">
              {personalInfo.name}: {personalInfo.fields}
            </span>
            <Name3D>{personalInfo.name}</Name3D>
          </h1>
          <div
            role="group"
            aria-label="Four fields"
            className="flex max-w-[44rem] flex-wrap gap-x-[0.35em] font-display text-[clamp(2.25rem,min(4.6vw,9svh),4.25rem)] font-medium leading-[1.08] tracking-[-0.03em]"
          >
            {fields.map((field, index) => (
              <button
                key={field.id}
                type="button"
                onClick={() => setOpen(field)}
                onPointerEnter={show(field.id)}
                onPointerLeave={hide}
                onFocus={show(field.id)}
                onBlur={hide}
                aria-haspopup="dialog"
                aria-label={`${field.word}: what I do in this field`}
                className="hero-word focus-mark cursor-pointer hover:text-brass"
                style={{ "--i": index } as CSSProperties}
              >
                {field.word}.
              </button>
            ))}
          </div>
          <p className="max-w-[34rem] text-lg leading-relaxed text-band-ink-2">{personalInfo.message}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="btn btn-brass">
              See the work
            </a>
            <a href="#contact" className="btn btn-glass">
              Get in touch
            </a>
          </div>
        </div>

        <figure
          className="relative mx-auto w-full max-w-[28rem] pb-8"
          onPointerEnter={show("me")}
          onPointerLeave={hide}
        >
          <div className="tilt">
            <div className="metal-frame">
              <img
                src={portraitLarge}
                srcSet={`${portraitSmall} 560w, ${portraitLarge} 900w`}
                sizes="(min-width: 64rem) 28rem, 100vw"
                width={900}
                height={1086}
                fetchPriority="high"
                alt="Mirza Aslam Baig at a desk with a laptop"
                className="aspect-[5/6] w-full bg-band rounded-[calc(0.5rem-2px)] object-cover lg:max-h-[calc(100svh-11rem)]"
              />
            </div>
          </div>
          <figcaption className="glass absolute inset-x-5 bottom-0 rounded-md border border-band-rule px-5 py-4 md:inset-x-8">
            <span className="block font-semibold">Coordination across the Capital Group</span>
            <span className="text-band-ink-2">{personalInfo.location}</span>
          </figcaption>
          {active && <PopOut key={active} cards={cards} from={from} />}
        </figure>
      </div>

      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.title ?? "Field"}>
        {open && (
          <>
            <h2 className="pr-12 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-tight tracking-[-0.02em]">
              {open.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-band-ink-2">{open.description}</p>
            <ul className="mt-6 border-t border-band-rule">
              {workIn(open.id).map((item, index) => (
                <li
                  key={item.title}
                  className="popup-item flex flex-wrap justify-between gap-x-6 border-b border-band-rule py-3"
                  style={{ "--i": index } as CSSProperties}
                >
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="text-band-ink-2">{item.detail}</span>
                  </span>
                  <span className="text-brass">{item.status}</span>
                </li>
              ))}
            </ul>
            <a
              href="#fields"
              className="btn btn-brass mt-7"
              onClick={() => {
                onSelect(open.id);
                setOpen(null);
              }}
            >
              See how it connects
            </a>
          </>
        )}
      </Modal>
    </section>
  );
}
