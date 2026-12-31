import { toneAt } from "@/data/tones";
import { useState, type CSSProperties } from "react";
import { Check, Compass, HeartHandshake, Plus, Target, type LucideIcon } from "lucide-react";
import { Modal } from "@/components/fx/Modal";
import { Next } from "@/components/site/Next";
import { courses, type Course } from "@/data/courses";

const PATH = [
  { stage: "Beginner", name: "Computer Foundation with AI", covers: "Computer basics and AI literacy" },
  { stage: "Intermediate", name: "FAME", covers: "Finance and analytics fundamentals" },
  { stage: "Advanced", name: "Data Analytics", covers: "Dashboards and business storytelling" },
  { stage: "Expert", name: "Full Stack and AI systems", covers: "Build, deploy, automate" },
];

const PRINCIPLES: [string, string, LucideIcon][] = [
  ["Vision", "A practical education ecosystem where learning changes real lives.", Target],
  [
    "Mission",
    "To simplify complex knowledge with interactive learning, emotional intelligence, AI tools and clear structure.",
    Compass,
  ],
  [
    "Values",
    "Honesty, growth, practical learning, discipline, responsibility, compassion, innovation and respect for learners.",
    HeartHandshake,
  ],
];

export function Teaching() {
  const [open, setOpen] = useState<Course | null>(null);

  return (
    <section id="teaching" className="section relative isolate overflow-clip" aria-labelledby="teaching-title">
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="teaching-title" data-reveal className="section-title lg:col-span-5">
            What I teach
          </h2>
          <p className="text-lg leading-relaxed text-ink-2 lg:col-span-7">
            English and overseas interview preparation, plus technology and accounting courses.
            Learners start with why something works, then practise on real tasks.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5" aria-label="Course programmes">
          {courses.map((course, index) => (
            <li key={course.id} data-reveal style={toneAt(index)} className="grid">
              <button
                type="button"
                onClick={() => setOpen(course)}
                aria-haspopup="dialog"
                className="role-card focus-mark flex min-h-24 cursor-pointer flex-col items-start justify-between gap-3 p-4 text-left"
              >
                <span className="font-semibold leading-snug">{course.name}</span>
                <span className="flex w-full items-center justify-between text-(--tone)">
                  {course.duration}
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <h3 className="item-title mt-12">Learning path</h3>
        <ol className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:items-end">
          {PATH.map((step, index) => (
            <li
              key={step.stage}
              data-reveal
              style={{ ...toneAt(index, "band"), "--i": index, "--rise": `${index * 1.25}rem` } as CSSProperties}
              className="relative rounded-md bg-band p-4 text-band-ink lg:p-6 lg:pb-[calc(1.5rem+var(--rise))]"
            >
              <span className="grow absolute inset-x-0 top-0 block h-1 rounded-t-md bg-(--tone)" />
              <p className="font-semibold text-(--tone)">{step.stage}</p>
              <p className="mt-1 font-display text-lg font-medium leading-snug lg:text-xl">{step.name}</p>
              <p className="mt-1 text-band-ink-2">{step.covers}</p>
            </li>
          ))}
        </ol>
        <dl data-reveal className="mt-12 grid gap-x-8 gap-y-6 lg:grid-cols-3">
          {PRINCIPLES.map(([term, text, Icon], index) => (
            <div key={term} style={toneAt(index)}>
              <dt className="flex items-center gap-2.5 text-lg font-semibold">
                <Icon className="size-5 text-(--tone)" strokeWidth={1.75} aria-hidden />
                {term}
              </dt>
              <dd className="mt-1.5 leading-relaxed text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Next href="#ideas">Videos</Next>
      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.name ?? "Course"}>
        {open && (
          <>
            <h2 className="pr-12 font-display text-[clamp(1.5rem,3.2vw,2.25rem)] font-medium leading-tight tracking-[-0.02em]">
              {open.name}
            </h2>
            <p className="mt-2 text-lg text-brass">
              {open.duration}, {open.level.toLowerCase()} level
            </p>
            <ul className="mt-6 grid gap-3 border-t border-band-rule pt-6 sm:grid-cols-2">
              {open.keyTopics.map((topic, index) => (
                <li key={topic} className="popup-item flex gap-3" style={{ "--i": index } as CSSProperties}>
                  <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden />
                  {topic}
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>
    </section>
  );
}
