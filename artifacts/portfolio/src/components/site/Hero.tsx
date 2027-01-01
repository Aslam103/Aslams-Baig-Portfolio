import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import { Briefcase, Languages, Network, Plus, Workflow } from "lucide-react";
import { ConnectField } from "@/components/fx/ConnectField";
import { Modal } from "@/components/fx/Modal";
import { Name3D } from "@/components/fx/Name3D";
import { PopOut, type PopOutCard } from "@/components/fx/PopOut";
import { useTilt } from "@/components/fx/useTilt";
import { OrbitingChannels } from "@/components/site/ChannelCoins";
import { fields, work, type Field, type FieldId } from "@/data/fields";
import { personalInfo } from "@/data/personalInfo";
import { tone } from "@/data/tones";
import portraitLarge from "@/assets/portrait-900.webp";
import portraitSmall from "@/assets/portrait-560.webp";

const ABOUT_ME: PopOutCard[] = [
  { title: "About 15 companies", detail: "Coordination", icon: Network, field: "business" },
  { title: "n8n and Docker", detail: "Automation", icon: Workflow, field: "technology" },
  { title: `${personalInfo.languages.length} languages`, detail: "Spoken and read", icon: Languages, field: "ideas" },
  { title: personalInfo.experience, detail: "Experience", icon: Briefcase, field: "people" },
];

const workIn = (field: FieldId) => work.filter((item) => item.fields.includes(field));

export function Hero() {
  const [active, setActive] = useState<FieldId | null>(null);
  const [from, setFrom] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState<Field | null>(null);
  const section = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLElement>(null);
  const [arrived, setArrived] = useState(false);
  useTilt(section);

  // The cards come out of the portrait as soon as it is on screen.
  useEffect(() => {
    const element = portrait.current;
    if (!element) return;
    let timer = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        seen.disconnect();
        timer = window.setTimeout(() => {
          const box = element.getBoundingClientRect();
          setFrom({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
          setArrived(true);
        }, 1100);
      },
      { threshold: 0.45 },
    );
    seen.observe(element);
    return () => {
      seen.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const show = (id: FieldId) => (event: SyntheticEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const pointer = event.nativeEvent instanceof PointerEvent ? event.nativeEvent : null;
    setFrom({
      x: pointer?.clientX ?? box.left + box.width / 2,
      y: pointer?.clientY ?? box.top + box.height / 2,
    });
    setActive(id);
  };
  const hide = () => setActive(null);

  const activeField = fields.find((field) => field.id === active);
  const cards = activeField
    ? workIn(activeField.id)
        .slice(0, 4)
        .map((item) => ({ ...item, detail: item.status, icon: activeField.icon, field: activeField.id }))
    : ABOUT_ME;

  return (
    <section
      ref={section}
      id="top"
      className="relative isolate overflow-clip bg-band pt-(--header) text-band-ink [--focus:var(--band-ink)]"
    >
      <div className="hero-ground absolute inset-0 -z-10" />
      <ConnectField active={active} className="-z-10" />

      <div className="hero-leave shell grid grid-cols-1 items-center gap-8 py-8 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-14 lg:py-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] xl:gap-20">
        <div className="flex flex-col gap-5 lg:gap-7">
          <h1 className="font-display font-medium tracking-[-0.03em]">
            <span className="sr-only">
              {personalInfo.name}: {personalInfo.fields}
            </span>
            <Name3D>{personalInfo.name.replace(" Bismillah", "\nBismillah")}</Name3D>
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
                className="hero-word focus-mark cursor-pointer text-(--tone) hover:brightness-125"
                style={{ ...tone(field.id, "band"), "--i": index } as CSSProperties}
              >
                {field.word}.
                <Plus className="mb-[0.5em] ml-[0.08em] inline size-[0.34em] text-band-ink-2" strokeWidth={3} aria-hidden />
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

        <figure ref={portrait} className="portrait-in relative mx-auto w-full max-w-[25rem] lg:max-w-[30rem]">
          <div className="tilt relative aspect-square p-[9%]">
            <span aria-hidden className="orbit-glow" />
            <span aria-hidden className="orbit orbit-dash" />
            <span aria-hidden className="orbit orbit-metal" />
            <img
              src={portraitLarge}
              srcSet={`${portraitSmall} 560w, ${portraitLarge} 900w`}
              sizes="(min-width: 64rem) 28rem, 100vw"
              width={900}
              height={1086}
              fetchPriority="high"
              alt="Mirza Aslam Bismillah Baig at a desk with a laptop"
              className="relative size-full rounded-full bg-band object-cover object-[50%_18%]"
            />
            <OrbitingChannels />
            {(active || arrived) && <PopOut key={active ?? "me"} cards={cards} from={from} />}
          </div>
          <figcaption className="relative mt-5 text-center">
            <span className="block font-semibold">Coordination across the Capital Group</span>
            <span className="text-band-ink-2">{personalInfo.location}</span>
          </figcaption>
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
                    <a href={item.href} onClick={() => setOpen(null)} className="link font-semibold">
                      {item.title}
                    </a>
                    <span className="block text-band-ink-2">{item.detail}</span>
                  </span>
                  <span className="text-brass">{item.status}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>
    </section>
  );
}
