import { useLayoutEffect, useRef, type CSSProperties } from "react";

export interface PopOutCard {
  title: string;
  detail: string;
}

// Clear of the face at every size.
const PLACES = [
  "-right-4 top-2 xl:-right-5 min-[90rem]:-right-16",
  "-left-4 top-[42%] xl:-left-16",
  "-right-4 bottom-28 xl:-right-5 min-[90rem]:-right-12",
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
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 max-lg:hidden">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className={`pop-card absolute w-44 xl:w-48 min-[90rem]:w-60 px-4 min-[90rem]:px-5 py-4 ${PLACES[index]}`}
          style={{ "--i": index } as CSSProperties}
        >
          <p className="font-display text-xl font-medium leading-snug">{card.title}</p>
          <p className="mt-1 leading-snug text-band-ink-2">{card.detail}</p>
        </div>
      ))}
    </div>
  );
}
