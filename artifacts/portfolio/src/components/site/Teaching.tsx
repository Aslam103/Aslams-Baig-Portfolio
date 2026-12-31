import { useState, type CSSProperties } from "react";
import { Plus } from "lucide-react";
import { Backdrop, Mark } from "@/components/fx/Backdrop";
import writingHands from "@/assets/bg-writing-hands.webp";
import { Next } from "@/components/site/Next";
import { courses, type CourseCategory } from "@/data/courses";

const PATH = [
  { stage: "Beginner", name: "Computer Foundation with AI", covers: "Computer basics and AI literacy" },
  { stage: "Intermediate", name: "FAME", covers: "Finance and analytics fundamentals" },
  { stage: "Advanced", name: "Data Analytics", covers: "Dashboards and business storytelling" },
  { stage: "Expert", name: "Full Stack and AI systems", covers: "Build, deploy, automate" },
];

const VALUES = [
  "Honesty",
  "Growth",
  "Practical learning",
  "Discipline",
  "Responsibility",
  "Compassion",
  "Innovation",
  "Respect for learners",
];

const FILTERS: { id: "all" | CourseCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "core", label: "Core" },
  { id: "specialization", label: "Specialised" },
  { id: "modular", label: "Short" },
];

export function Teaching() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const visible = courses.filter((course) => filter === "all" || course.category === filter);

  return (
    <section id="teaching" className="section relative isolate overflow-clip" aria-labelledby="teaching-title">
      <Backdrop image={writingHands} className="fade-right -z-10 opacity-20" />
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pr-10">
          <div className="lg:sticky lg:top-32">
            <h2 id="teaching-title" data-reveal className="section-title">
              Understand it first. Then <Mark>make it yours</Mark>.
            </h2>
            <div className="mt-8 grid max-w-[34rem] gap-5 text-lg leading-relaxed text-ink-2">
              <p>
                I teach English and prepare learners for overseas interviews, where a clear answer
                matters more than a memorised one.
              </p>
              <p>
                In technology and accounting courses, learners start with why something works, then
                practise on real tasks at their own pace.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="item-title">Course programmes</h3>
            <div role="group" aria-label="Filter courses" className="flex flex-wrap gap-1">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className="focus-mark min-h-11 cursor-pointer rounded-sm px-3 text-ink-2 hover:bg-paper-2 aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-5 border-t border-rule">
            {visible.map((course) => (
              <li key={course.id} data-reveal className="border-b border-rule">
                <details className="group">
                  <summary className="focus-mark grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-4 group-hover:text-emerald">
                    <span className="text-lg font-semibold">{course.name}</span>
                    <span className="flex items-center gap-4 text-ink-2">
                      {course.duration}
                      <Plus className="size-4 group-open:rotate-45" aria-hidden />
                    </span>
                  </summary>
                  <p className="max-w-[60ch] pb-5 leading-relaxed text-ink-2">
                    {course.level} level. Covers {course.keyTopics.join(", ")}.
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell mt-20 lg:mt-28">
        <h3 className="item-title">Start where you are, then climb</h3>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          {PATH.map((step, index) => (
            <li
              key={step.stage}
              data-reveal
              style={{ "--i": index, "--rise": `${index * 2.25}rem` } as CSSProperties}
              className="relative rounded-md bg-band p-6 text-band-ink lg:pb-[calc(1.5rem+var(--rise))]"
            >
              <span className="metal-rule grow absolute inset-x-0 top-0 block" />
              <p className="text-brass">{step.stage}</p>
              <p className="mt-2 font-display text-xl font-medium leading-snug">{step.name}</p>
              <p className="mt-2 text-band-ink-2">{step.covers}</p>
            </li>
          ))}
        </ol>
        <dl data-reveal className="mt-16 grid gap-x-8 gap-y-10 lg:grid-cols-2">
          <div>
            <dt className="font-semibold text-emerald">Vision</dt>
            <dd className="mt-2 max-w-[30ch] font-display text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-snug">
              A practical education ecosystem where learning changes real lives.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-emerald">Mission</dt>
            <dd className="mt-2 max-w-[34ch] font-display text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-snug">
              To simplify complex knowledge with interactive learning, emotional intelligence, AI tools
              and clear structure.
            </dd>
          </div>
          <div className="lg:col-span-2">
            <dt className="font-semibold text-emerald">Values</dt>
            <dd className="mt-2 text-lg text-ink-2">{VALUES.join(", ")}</dd>
          </div>
        </dl>
        <Next href="#ideas">What happens to the questions a class has no time for?</Next>
      </div>
    </section>
  );
}
