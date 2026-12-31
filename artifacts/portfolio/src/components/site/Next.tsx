import { ArrowDown } from "lucide-react";

// A short pointer at the foot of a section: what comes next.
export function Next({ href, children }: { href: string; children: string }) {
  return (
    <p className="shell mt-10 flex justify-center lg:mt-12">
      <a
        href={href}
        className="focus-mark group inline-flex min-h-11 items-center gap-3 rounded-full border border-current/25 py-1.5 pl-5 pr-1.5 font-semibold hover:border-current"
      >
        Next: {children}
        <span className="next-arrow metal-frame grid size-8 place-items-center rounded-full text-band">
          <ArrowDown className="size-4" aria-hidden />
        </span>
      </a>
    </p>
  );
}
