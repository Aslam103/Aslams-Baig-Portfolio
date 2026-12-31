import type { ReactNode } from "react";

// Small everyday objects that show each problem faster than a paragraph would.
// They are decorative: the sentence beside each one says the same thing.
function Sheet({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-[24rem] rounded-md border border-rule bg-paper-2 p-5 shadow-[0_24px_48px_-28px_var(--shade)] ${className}`}
    >
      {children}
    </div>
  );
}

export function TaskWithoutOwner() {
  return (
    <Sheet className="lg:rotate-[1.2deg]">
      <p className="font-semibold">Monday, open tasks</p>
      {[
        ["Call the supplier", "Done"],
        ["Book the room", "Done"],
      ].map(([task, state]) => (
        <p key={task} className="mt-3 flex justify-between border-t border-rule pt-3 text-ink-2">
          <span>{task}</span>
          <span>{state}</span>
        </p>
      ))}
      <p className="mt-3 flex items-center justify-between border-t border-rule pt-3">
        <span className="font-semibold">Send the final plan</span>
        <span className="min-w-28 rounded-sm border-2 border-dashed border-brass-deep px-3 py-1 text-center">
          Owner?
        </span>
      </p>
    </Sheet>
  );
}

export function SameFileAgain() {
  const files = ["report.xlsx", "report-final.xlsx", "report-final-2.xlsx", "report-FINAL-really.xlsx"];
  return (
    <Sheet className="lg:-rotate-1">
      <p className="font-semibold">New system, shared folder</p>
      <ul className="mt-3">
        {files.map((file, index) => (
          <li
            key={file}
            className={`border-t border-rule py-2.5 font-mono text-[0.9375rem] ${index === files.length - 1 ? "text-ink" : "text-ink-2"}`}
            style={{ paddingLeft: `${index * 0.9}rem` }}
          >
            {file}
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

export function OneMoreQuestion() {
  return (
    <Sheet className="grid gap-3 lg:rotate-1">
      <p className="w-fit rounded-md bg-paper px-4 py-2.5">Tell me about yourself.</p>
      <p className="w-[85%] justify-self-end rounded-md bg-emerald px-4 py-2.5 text-emerald-ink">
        I am hardworking, punctual and a quick learner.
      </p>
      <p className="w-fit rounded-md bg-paper px-4 py-2.5 font-semibold">Give me one example.</p>
      <p className="justify-self-end rounded-md border-2 border-dashed border-brass-deep px-6 py-2">…</p>
    </Sheet>
  );
}

export function NoSource() {
  return (
    <Sheet className="lg:-rotate-[1.4deg]">
      <p className="text-ink-2">Forwarded many times</p>
      <p className="mt-2 font-display text-2xl font-medium leading-snug">
        “Scientists have now proved that…”
      </p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-rule pt-4">
        <dt className="text-ink-2">Which scientists</dt>
        <dd className="border-b-2 border-dashed border-brass-deep" />
        <dt className="text-ink-2">Where, when</dt>
        <dd className="border-b-2 border-dashed border-brass-deep" />
      </dl>
    </Sheet>
  );
}
