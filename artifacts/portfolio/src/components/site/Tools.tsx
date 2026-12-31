import { Next } from "@/components/site/Next";
import { resumeData } from "@/data/resume";

export function Tools() {
  return (
    <section
      id="tools"
      className="section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)]"
      aria-labelledby="tools-title"
    >
      <div className="hero-ground absolute inset-0 -z-10" />
      <div className="shell">
        <h2 id="tools-title" data-reveal className="section-title max-w-[20ch]">
          What is on the desk while I work.
        </h2>
        <dl className="mt-12 lg:mt-16">
          {resumeData.technicalSkills.map((group) => (
            <div
              key={group.group}
              data-reveal
              className="grid gap-x-8 gap-y-3 border-t border-band-rule py-7 lg:grid-cols-12"
            >
              <dt className="text-brass lg:col-span-3 lg:pt-2">{group.group}</dt>
              <dd className="lg:col-span-9">
                <ul className="flex flex-wrap gap-x-7 gap-y-1.5 font-display text-[clamp(1.375rem,2.3vw,2rem)] font-medium leading-snug">
                  {group.items.map((item) => (
                    <li key={item} className="hover:text-brass">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <Next href="#teaching">And the people who have to use the tools?</Next>
      </div>
    </section>
  );
}
