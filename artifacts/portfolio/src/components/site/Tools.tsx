import { ConnectField } from "@/components/fx/ConnectField";
import { Next } from "@/components/site/Next";
import { toneAt } from "@/data/tones";
import { resumeData } from "@/data/resume";

export function Tools() {
  return (
    <section
      id="tools"
      className="band-open section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)]"
      aria-labelledby="tools-title"
    >
      <div className="hero-ground absolute inset-0 -z-10" />
      <ConnectField className="-z-10" />
      <div className="shell">
        <h2 id="tools-title" data-reveal className="section-title">
          Skills and tools
        </h2>
        <dl className="mt-8">
          {resumeData.technicalSkills.map((group, index) => (
            <div
              key={group.group}
              data-reveal
              style={toneAt(index, "band")}
              className="grid gap-x-8 gap-y-1.5 border-t border-band-rule py-4 lg:grid-cols-12"
            >
              <dt className="font-semibold text-(--tone) lg:col-span-3 lg:pt-1">{group.group}</dt>
              <dd className="lg:col-span-9">
                <ul className="flex flex-wrap gap-x-5 gap-y-1 font-display text-[clamp(1.125rem,1.7vw,1.5rem)] font-medium leading-snug">
                  {group.items.map((item) => (
                    <li key={item} className="hover:text-(--tone)">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Next href="#teaching">Teaching</Next>
    </section>
  );
}
