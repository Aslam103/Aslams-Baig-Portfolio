import type { ReactNode } from "react";

// What each system does, shown on made-up sample data and labelled as such.
function Stage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure>
      <div className="grid items-center gap-5 rounded-md bg-band p-5 text-band-ink [--focus:var(--band-ink)] md:p-9 lg:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] lg:gap-0">
        {children}
      </div>
      <figcaption className="mt-3 text-sm text-ink-2">{label}</figcaption>
    </figure>
  );
}

function Bridge() {
  return (
    <span
      aria-hidden="true"
      className="metal-rule grow block max-lg:mx-auto max-lg:h-8 max-lg:w-0.5 lg:w-full"
    />
  );
}

const FIELDS = [
  { name: "Name", value: "A. Sample", score: 96, state: "Accepted" },
  { name: "Education", value: "B.Com, 2019", score: 88, state: "Accepted" },
  { name: "Experience", value: "3 years, accounts", score: 54, state: "Corrected by a person" },
];

function ResumeVisual() {
  return (
    <Stage label="Illustration with sample data: a scanned résumé on the left, reviewed fields on the right.">
      <div className="mx-auto w-full max-w-[24rem] -rotate-2 rounded-sm bg-band-ink p-6 font-display text-lg leading-snug text-band">
        <p className="text-2xl font-medium">A. Sample</p>
        <p className="mt-3">
          <span className="marked">B.Com</span>, passed <span className="marked">2019</span>
        </p>
        <p className="mt-2">
          worked in <span className="marked">accounts</span> since 2 / <span className="marked">3 yrs</span>{" "}
          (see over)
        </p>
        <p className="mt-2 opacity-70">Hobbies: cricket, reading</p>
      </div>
      <Bridge />
      <dl className="grid gap-5">
        {FIELDS.map((field) => (
          <div key={field.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <dt className="text-band-ink-2">{field.name}</dt>
              <dd className={field.score < 60 ? "text-brass" : "text-band-ink-2"}>{field.state}</dd>
            </div>
            <dd className="text-lg font-semibold">{field.value}</dd>
            <dd className="mt-1.5 flex items-center gap-3">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-band-rule">
                <span
                  className="grow block h-full rounded-full bg-(image:--metal)"
                  style={{ width: `${field.score}%` }}
                />
              </span>
              <span className="text-sm text-band-ink-2">{(field.score / 100).toFixed(2)}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Stage>
  );
}

function ChatVisual() {
  return (
    <Stage label="Illustration of the two paths a question can take.">
      <div className="grid gap-3">
        <p className="w-fit rounded-md bg-band-rule px-4 py-3">When does the next batch start?</p>
        <p className="w-fit rounded-md bg-band-rule px-4 py-3">What documents do I bring?</p>
        <p className="w-fit rounded-md border border-brass px-4 py-3">I cannot pay this month. What can I do?</p>
      </div>
      <Bridge />
      <div className="grid gap-3">
        <p className="rounded-md bg-emerald-deep px-4 py-3">
          <span className="block text-band-ink-2">Answered from the knowledge base</span>
          <span className="font-semibold">The first two, straight away</span>
        </p>
        <p className="rounded-md bg-(image:--metal) px-4 py-3 text-band">
          <span className="block">Passed to a person</span>
          <span className="font-semibold">The third, because it needs one</span>
        </p>
      </div>
    </Stage>
  );
}

function CmsVisual() {
  return (
    <Stage label="Illustration of the draft and the published copy, kept apart until somebody publishes.">
      <div className="rounded-md border border-dashed border-brass p-5">
        <p className="text-brass">Draft</p>
        <p className="mt-2 font-display text-2xl font-medium leading-snug">
          Next batch starts in <s className="text-band-ink-2">June</s> July
        </p>
        <p className="mt-3 text-band-ink-2">Only the editor sees this.</p>
      </div>
      <Bridge />
      <div className="rounded-md border border-band-rule bg-emerald-deep p-5">
        <p className="text-band-ink-2">Published</p>
        <p className="mt-2 font-display text-2xl font-medium leading-snug">Next batch starts in July</p>
        <p className="mt-3 text-band-ink-2">Changes only when somebody publishes.</p>
      </div>
    </Stage>
  );
}

export const caseVisuals: Record<string, () => ReactNode> = {
  "resume-intelligence": ResumeVisual,
  "support-chatbot": ChatVisual,
  "portfolio-cms": CmsVisual,
};
