import type { LucideIcon } from "lucide-react";
import type { FieldId } from "@/data/fields";
import { tone } from "@/data/tones";
import { useLayoutEffect, useRef, type CSSProperties } from "react";

export interface PopOutCard {
  title: string;
  detail: string;
  icon: LucideIcon;
  field: FieldId;
}

// The corners around the round portrait, clear of the face.
const PLACES = [
  "left-0 top-0 lg:-left-6",
  "right-0 top-4 lg:-right-4",
  "right-0 bottom-0 lg:-right-4",
  "left-0 bottom-4 lg:-left-6",
];

// Cards that burst out of the pointer and settle around the portrait. They
// repeat what the field popup says in full, so they stay out of the way of
// clicks and assistive technology.
export function PopOut({ cards, from }: { cards: PopOutCard[]; from: { x: number; y: number } }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    for (const card of root.current?.children ?? []) {
      if (!(card instanceof HTMLElement)) continue;
      const place = card.getBoundingClientRect();
      card.style.setProperty("--from-x", `${from.x - place.left - place.width / 2}px`);
      card.style.setProperty("--from-y", `${from.y - place.top - place.height / 2}px`);
      card.classList.add("pop-out");
    }
  }, [from]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {cards.map(({ title, detail, field, icon: Icon }, index) => (
        <div
          key={title}
          className={`pop-card absolute flex max-w-[10rem] items-center gap-2.5 p-2 pr-3 sm:max-w-[11rem] xl:max-w-[15rem] sm:gap-3 sm:p-3 sm:pr-4 ${PLACES[index]}`}
          style={{ ...tone(field, "band"), "--i": index } as CSSProperties}
        >
          <span className="role-icon grid size-9 shrink-0 place-items-center rounded-full sm:size-11">
            <Icon className="size-4 sm:size-5" strokeWidth={1.75} />
          </span>
          <p className="leading-tight">
            <span className="block font-semibold">{title}</span>
            <span className="mt-0.5 block text-sm leading-snug text-band-ink-2">{detail}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
