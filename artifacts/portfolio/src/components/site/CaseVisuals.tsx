import type { ReactNode } from "react";
import { CrmScreens } from "@/components/site/CrmScreens";
import { ReviewDemo } from "@/components/site/ReviewDemo";

// What each system does, with content from this site.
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

function ChatVisual() {
  return (
    <Stage label="The two paths a question can take, with questions about the real courses.">
      <div className="grid gap-3">
        <p className="w-fit rounded-md bg-band-rule px-4 py-3">How long is the Data Analytics course?</p>
        <p className="w-fit rounded-md bg-band-rule px-4 py-3">Does Power BI include dashboards?</p>
        <p className="w-fit rounded-md border border-brass px-4 py-3">Which course is right for me?</p>
      </div>
      <Bridge />
      <div className="grid gap-3">
        <p className="rounded-md bg-emerald-deep px-4 py-3">
          <span className="block text-band-ink-2">Answered from the knowledge base</span>
          <span className="font-semibold">“14 weeks.” “Yes, interactive dashboards.”</span>
        </p>
        <p className="rounded-md bg-(image:--metal) px-4 py-3 text-band">
          <span className="block">Passed to a person</span>
          <span className="font-semibold">Choosing a course needs a conversation</span>
        </p>
      </div>
    </Stage>
  );
}

function CmsVisual() {
  return (
    <Stage label="The draft and the published copy, kept apart until somebody publishes.">
      <div className="rounded-md border border-dashed border-brass p-5">
        <p className="text-brass">Draft</p>
        <p className="mt-2 font-display text-2xl font-medium leading-snug">
          Experience: <s className="text-band-ink-2">10</s> 11 roles
        </p>
        <p className="mt-3 text-band-ink-2">Only the editor sees this.</p>
      </div>
      <Bridge />
      <div className="rounded-md border border-band-rule bg-emerald-deep p-5">
        <p className="text-band-ink-2">Published</p>
        <p className="mt-2 font-display text-2xl font-medium leading-snug">Experience: 11 roles</p>
        <p className="mt-3 text-band-ink-2">Changes only when somebody publishes.</p>
      </div>
    </Stage>
  );
}

export const caseVisuals: Record<string, () => ReactNode> = {
  "office-crm": CrmScreens,
  "resume-intelligence": ReviewDemo,
  "support-chatbot": ChatVisual,
  "portfolio-cms": CmsVisual,
};
