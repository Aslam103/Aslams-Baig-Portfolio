import { useState } from "react";

type Decision = "accept" | "modify" | "reject";

// Lines from my own résumé, as this site publishes them.
const CLAIMS = [
  { id: "name", label: "Name", read: "Mirza Aslam Bismillah Baig" },
  { id: "education", label: "Education", read: "MS-CIT, 84%" },
  { id: "experience", label: "Experience", read: "Zakat Center India, Hyderabad, 2 years" },
  { id: "skills", label: "Skills", read: "Python, FastAPI, n8n, React" },
];

const ACTIONS: { id: Decision; label: string }[] = [
  { id: "accept", label: "Accept" },
  { id: "modify", label: "Correct" },
  { id: "reject", label: "Reject" },
];

interface Review {
  claim_id: string;
  original_claim: string;
  review_decision: Decision;
  final_value: string | null;
  reviewed_at: string;
}

// The rule comes from review_claim() in the public resume_system repository:
// the original reading is always kept, whatever the reviewer decides.
export function ReviewDemo() {
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [lastId, setLastId] = useState<string | null>(null);
  const last = lastId ? reviews[lastId] : undefined;
  const left = CLAIMS.length - Object.keys(reviews).length;

  const decide = (claim: (typeof CLAIMS)[number], decision: Decision, value = claim.read) => {
    setReviews({
      ...reviews,
      [claim.id]: {
        claim_id: claim.id,
        original_claim: claim.read,
        review_decision: decision,
        final_value: decision === "reject" ? null : value,
        reviewed_at: new Date().toISOString(),
      },
    });
    setLastId(claim.id);
  };

  return (
    <figure>
      <div className="grid gap-8 rounded-md bg-band p-5 text-band-ink [--focus:var(--band-ink)] md:p-9 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <p className="font-display text-2xl font-medium">Try it on my own résumé. You are the reviewer.</p>
          <ul className="mt-5 grid gap-4">
            {CLAIMS.map((claim) => {
              const review = reviews[claim.id];
              return (
                <li key={claim.id} className="border-t border-band-rule pt-4">
                  <p>
                    <span className="text-band-ink-2">{claim.label}: </span>
                    <span className={`font-semibold ${review?.review_decision === "reject" ? "line-through" : ""}`}>
                      {claim.read}
                    </span>
                  </p>
                  <div role="group" aria-label={`Decision for ${claim.label}`} className="mt-3 flex flex-wrap gap-2">
                    {ACTIONS.map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        aria-pressed={review?.review_decision === action.id}
                        onClick={() => decide(claim, action.id)}
                        className="focus-mark min-h-10 cursor-pointer rounded-full border border-band-rule px-4 hover:border-brass aria-pressed:border-brass aria-pressed:bg-(image:--metal) aria-pressed:font-semibold aria-pressed:text-band"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                  {review?.review_decision === "modify" && (
                    <label className="popup-item mt-3 grid gap-1.5">
                      <span className="text-band-ink-2">Type the correction</span>
                      <input
                        value={review.final_value ?? ""}
                        maxLength={80}
                        onChange={(event) => decide(claim, "modify", event.target.value)}
                        className="focus-mark h-11 rounded-sm border border-band-ink-2 bg-transparent px-3"
                      />
                    </label>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-md border border-band-rule p-5">
          <p role="status" className="text-brass">
            {!last
              ? "The record appears here"
              : left
                ? `Saved, ${left} still to review`
                : "All reviewed, and nothing was overwritten"}
          </p>
          {last ? (
            <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-[0.9375rem] leading-relaxed">
              {JSON.stringify(last, null, 2)}
            </pre>
          ) : (
            <p className="mt-4 leading-relaxed text-band-ink-2">
              Accept, correct or reject any line. The original reading stays in the record whatever you
              choose.
            </p>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-2">
        A working copy of the review step. It runs in your browser and nothing is sent anywhere.
      </figcaption>
    </figure>
  );
}
