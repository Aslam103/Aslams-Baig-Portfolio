import { useState } from "react";
import { Mark } from "@/components/fx/Backdrop";
import { Modal } from "@/components/fx/Modal";
import { caseVisuals } from "@/components/site/CaseVisuals";
import { Next } from "@/components/site/Next";
import { caseStudies, type CaseStudy } from "@/data/caseStudies";

// Decorative. Taken from core/interpretation/human_review.py in the public
// resume_system repository, so the texture is the real work.
const CODE = `def review_claim(claim, decision, reviewer, ...):
    """
    Apply human review on a single claim.
    Original claim is preserved verbatim.
    """

    if decision not in REVIEW_DECISIONS:
        raise ValueError(f"Invalid review decision: {decision}")

    reviewed = {
        "claim_id": claim["claim_id"],
        "original_claim": claim,
        "review_decision": decision,
        "reviewed_by": reviewer,
        "reviewed_at": datetime.utcnow().isoformat()
    }

    if decision == "accept":
        reviewed.update({
            "final_value": claim["value"],
        })

    elif decision == "reject":
        reviewed.update({
            "final_value": None,
            "final_confidence": 0.0,
        })`;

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
      <pre
        aria-hidden="true"
        className="ghost-code pointer-events-none absolute right-0 top-10 -z-10 select-none font-mono text-lg leading-relaxed text-ink max-lg:hidden"
      >
        {CODE}
      </pre>
      <div className="shell">
        <h2 id="work-title" data-reveal className="section-title mb-14 max-w-[18ch] lg:mb-20">
          Three problems I <Mark>could not leave alone</Mark>.
        </h2>
        {caseStudies.map((study) => (
          <article
            key={study.id}
            className="border-t border-rule py-12 first-of-type:border-t-0 first-of-type:pt-0 last:pb-0 lg:py-16"
            data-testid={`case-${study.id}`}
          >
            <div data-reveal className="mb-8 grid gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9">
                <h3 className="font-semibold text-emerald">{study.title}</h3>
                <p className="mt-2 max-w-[26ch] font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em]">
                  {study.hook}
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setOpen(study)}
                  aria-label={`See how it works: ${study.title}`}
                >
                  See how it works
                </button>
              </div>
            </div>
            <div data-reveal>{caseVisuals[study.id]?.()}</div>
          </article>
        ))}
        <Next href="#tools">What were they built with?</Next>
      </div>
      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.title ?? "Case study"} wide>
        {open && <Detail study={open} />}
      </Modal>
    </section>
  );
}
