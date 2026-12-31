import { ArrowDown } from "lucide-react";

// Each part of the page ends on the question the next part answers.
export function Next({ href, children }: { href: string; children: string }) {
  return (
    <p className="mt-14 lg:mt-20">
      <a
        href={href}
        className="focus-mark group inline-flex items-center gap-4 font-display text-[clamp(1.25rem,2vw,1.625rem)] font-medium leading-snug"
      >
        <span className="metal-frame grid size-11 shrink-0 place-items-center rounded-full text-band">
          <ArrowDown className="size-5" aria-hidden />
        </span>
        <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-current">
          {children}
        </span>
      </a>
    </p>
  );
}
