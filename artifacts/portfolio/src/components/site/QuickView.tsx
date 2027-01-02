import { useState } from "react";
import { Modal } from "@/components/fx/Modal";
import { plans } from "@/data/fields";
import { personalInfo } from "@/data/personalInfo";

const FACTS = [
  ["Experience", `${personalInfo.experience} in offices, classrooms and technology`],
  ["Now", "Coordinating across approximately 15 companies in the Capital Group"],
  ["Builds", "An office CRM, Python pipelines, n8n and Google Apps Script automations, React sites"],
  ["Teaches", "Technology, accounting, English and overseas interview preparation"],
  ["Speaks", personalInfo.languages.join(", ")],
  ["Planning", `${plans.join(", ")}.`],
  ["Based in", personalInfo.location],
] as const;

export function QuickView() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const download = async () => {
    setNotice("");
    try {
      (await import("@/lib/generateResume")).downloadResumePdf();
    } catch {
      setNotice("The résumé could not be created. Please try again.");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="btn btn-brass mr-1 min-h-10 whitespace-nowrap px-3.5 py-1.5 max-[22rem]:hidden"
      >
        <span className="sm:hidden">Quick view</span>
        <span className="max-sm:hidden">In 30 seconds</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label="Aslam in 30 seconds">
        <h2 className="pr-12 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-tight tracking-[-0.02em]">
          Aslam in 30 seconds
        </h2>
        <dl className="mt-6 border-t border-band-rule">
          {FACTS.map(([term, text], index) => (
            <div
              key={term}
              className="popup-item grid gap-x-6 border-b border-band-rule py-3 sm:grid-cols-[7rem_1fr]"
              style={{ animationDelay: `${140 + index * 70}ms` }}
            >
              <dt className="text-brass">{term}</dt>
              <dd className="font-semibold">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className="btn btn-brass" onClick={() => void download()}>
            Download résumé
          </button>
          <a
            className="btn btn-glass"
            href="https://github.com/Aslam103/resume_system"
            target="_blank"
            rel="noreferrer"
          >
            Read real code
          </a>
        </div>
        <p role="status" className="mt-3 empty:hidden">
          {notice}
        </p>
      </Modal>
    </>
  );
}
