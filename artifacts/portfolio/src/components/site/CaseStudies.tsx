import { useState, type CSSProperties } from "react";
import { Bot, FileSearch, Files, LayoutTemplate, UsersRound } from "lucide-react";
import { ConnectField } from "@/components/fx/ConnectField";
import { Mark } from "@/components/fx/Backdrop";
import { Modal } from "@/components/fx/Modal";
import { caseVisuals } from "@/components/site/CaseVisuals";
import { Next } from "@/components/site/Next";
import { toneAt } from "@/data/tones";
import { caseStudies, type CaseStudy } from "@/data/caseStudies";
import { work } from "@/data/fields";
import crmDashboard from "@/assets/crm/dashboard.webp";

const ICONS = [UsersRound, Files, FileSearch, Bot, LayoutTemplate];

// Finished work that is shown elsewhere on the page, not in the cards above it.
const alsoBuilt = work.filter(
  (item) => item.status !== "Ongoing" && item.fields.includes("technology") && item.href !== "#work",
);

function Flow({ study }: { study: CaseStudy }) {
  return (
    <figure>
      <ol
        aria-label={study.flowLabel}
        className="grid overflow-hidden rounded-md border border-band-rule bg-band text-band-ink md:auto-cols-fr md:grid-flow-col"
      >
        {study.flow.map((stage) => (
          <li
            key={stage.step}
            className="relative border-band-rule p-5 max-md:not-first:border-t md:not-first:border-l lg:p-7 lg:pb-10"
          >
            <span className="metal-rule absolute inset-x-0 top-0 block" />
            <p className="font-display text-xl font-medium lg:text-2xl">{stage.step}</p>
            <p className="mt-1.5 text-band-ink-2 lg:mt-3">{stage.note}</p>
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">{study.flowLabel}</figcaption>
    </figure>
  );
}

function Detail({ study }: { study: CaseStudy }) {
  const Visual = caseVisuals[study.id];
  const parts = [
    ["The problem", study.problem],
    ["The approach", study.approach],
    ["What exists now", study.result],
    ["Still open", study.openPoint],
    ["Built with", `${study.tools.join(", ")}.`],
  ] as const;

  return (
    <>
      <h2 className="pr-12 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-tight tracking-[-0.02em]">
        {study.title}
      </h2>
      <dl className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {parts.map(([term, text]) => (
          <div key={term}>
            <dt className="font-semibold text-brass">{term}</dt>
            <dd className="mt-1.5 leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
      {Visual && (
        <div className="mt-7">
          <Visual />
        </div>
      )}
      <div className="mt-8">
        <Flow study={study} />
      </div>
      {study.evidence && (
        <a className="btn btn-brass mt-9" href={study.evidence.url} target="_blank" rel="noreferrer">
          {study.evidence.label}
        </a>
      )}
    </>
  );
}

export function CaseStudies() {
  const [open, setOpen] = useState<CaseStudy | null>(null);

  return (
    <section
      id="work"
      className="section relative isolate overflow-clip bg-paper-2"
      aria-labelledby="work-title"
    >
      <ConnectField tone="light" labels={false} className="-z-10" />
      <div className="shell">
        <h2 id="work-title" data-reveal className="section-title">
          Five systems I have <Mark>built</Mark>
        </h2>
        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2">
          {caseStudies.map((study, index) => {
            const Icon = ICONS[index % ICONS.length]!;
            return (
              <article
                key={study.id}
                data-reveal
                style={{ ...toneAt(index), "--i": index } as CSSProperties}
                className={`role-card relative flex flex-col p-5 md:p-7 ${index === 0 ? "lg:col-span-2 lg:min-h-[28rem] lg:pr-[54%]" : ""}`}
                data-testid={`case-${study.id}`}
              >
                <span aria-hidden className="role-icon grid size-14 place-items-center rounded-full">
                  <Icon className="size-6" strokeWidth={1.75} />
                </span>
                {index === 0 && (
                  <div className="metal-frame mt-5 lg:absolute lg:right-7 lg:top-7 lg:mt-0 lg:w-[50%] lg:max-w-[38.5rem]">
                    <img
                      src={crmDashboard}
                      alt="The CRM dashboard, filled with invented people and numbers"
                      width={1440}
                      height={900}
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-[calc(0.5rem-2px)] object-cover object-top"
                    />
                  </div>
                )}
                <h3 className="item-title mt-5">{study.title}</h3>
                <p className="mt-2 text-lg leading-snug">{study.hook}</p>
                <p className="mb-6 mt-4 text-ink-2">{study.tools.join(", ")}</p>
                <button
                  type="button"
                  className="btn mt-auto w-fit after:absolute after:inset-0"
                  onClick={() => setOpen(study)}
                  aria-haspopup="dialog"
                  aria-label={`See how it works: ${study.title}`}
                >
                  See how it works
                </button>
                {study.evidence && (
                  <a
                    className="link relative z-10 mt-4 w-fit font-semibold text-(--tone)"
                    href={study.evidence.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {study.evidence.label}
                  </a>
                )}
              </article>
            );
          })}
        </div>
        <h3 data-reveal className="item-title mt-12">
          Also built
        </h3>
        <ul data-reveal className="mt-4 grid gap-x-10 border-t border-rule sm:grid-cols-2">
          {alsoBuilt.map((item) => (
            <li key={item.title} className="border-b border-rule py-4">
              <a href={item.href} className="link font-semibold">
                {item.title}
              </a>
              <span className="mt-1 block text-ink-2">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <Next href="#tools">Skills</Next>
      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.title ?? "Case study"} wide>
        {open && <Detail study={open} />}
      </Modal>
    </section>
  );
}
