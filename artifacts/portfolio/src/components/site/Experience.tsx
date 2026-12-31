import { Plus } from "lucide-react";
import { Next } from "@/components/site/Next";
import { experience, qualifications } from "@/data/experience";
import { plans } from "@/data/fields";
import { personalInfo } from "@/data/personalInfo";

const longest = Math.max(...experience.map((item) => item.years ?? 0));

export function Experience() {
  return (
    <section id="experience" className="section ledger" aria-labelledby="experience-title">
      <div className="shell">
        <h2 id="experience-title" data-reveal className="section-title max-w-[22ch]">
          Classrooms, accounts, repairs, offices, and now a group.
        </h2>

        <ol className="mt-14 border-t border-rule">
          {experience.map((item) => (
            <li
              key={`${item.title}-${item.company}`}
              data-reveal
              className="grid gap-x-8 gap-y-1 border-b border-rule py-5 lg:grid-cols-12"
            >
              <div className="lg:col-span-3 lg:pt-1">
                <p className="text-ink-2">{item.period}</p>
                {item.years && (
                  <span
                    aria-hidden
                    className="grow mt-2 block h-2 max-w-full rounded-full bg-(image:--metal-emerald)"
                    style={{ width: `${(item.years / longest) * 100}%` }}
                  />
                )}
              </div>
              <div className="lg:col-span-5">
                <h3 className="item-title">{item.title}</h3>
                <p className="mt-1 font-semibold text-ink-2">{item.company}</p>
              </div>
              <div className="leading-relaxed text-ink-2 max-lg:mt-2 lg:col-span-4 lg:pt-1">
                <p>{item.description}</p>
                {item.details && (
                  <details className="group mt-2">
                    <summary className="focus-mark flex min-h-9 w-fit cursor-pointer list-none items-center gap-2 font-semibold text-emerald">
                      <Plus className="size-4 group-open:rotate-45" aria-hidden />
                      What I did there
                      <span className="sr-only">, {item.company}</span>
                    </summary>
                    <ul className="mt-2 grid list-disc gap-1.5 pl-5">
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="item-title">Qualifications</h3>
            <dl className="mt-4 grid gap-4">
              {qualifications.map((item) => (
                <div key={item.name}>
                  <dt className="font-semibold">{item.name}</dt>
                  <dd className="text-ink-2">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="item-title">Languages</h3>
            <p className="mt-4 text-ink-2">{personalInfo.languages.join(", ")}</p>
          </div>
          <div>
            <h3 className="item-title">What I plan to do next</h3>
            <ul className="mt-4 grid gap-2 text-ink-2">
              {plans.map((plan) => (
                <li key={plan}>{plan}</li>
              ))}
            </ul>
          </div>
        </div>
        <Next href="#contact">So, what is the problem on your side?</Next>
      </div>
    </section>
  );
}
