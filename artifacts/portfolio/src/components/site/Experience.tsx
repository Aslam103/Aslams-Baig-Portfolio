import { useState, type CSSProperties } from "react";
import { Check, Languages, Plus } from "lucide-react";
import { Modal } from "@/components/fx/Modal";
import { Next } from "@/components/site/Next";
import { experience, qualifications, type ExperienceItem } from "@/data/experience";
import { groupCompanies } from "@/data/group";
import { personalInfo } from "@/data/personalInfo";
import { tone, toneAt } from "@/data/tones";

const longest = Math.max(...experience.map((item) => item.years ?? 0));

export function Experience() {
  const [open, setOpen] = useState<ExperienceItem | null>(null);

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="shell">
        <h2 id="experience-title" data-reveal className="section-title max-w-[24ch]">
          {personalInfo.experience} across offices, classrooms and technology
        </h2>

        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {experience.map((item, index) => {
            const Icon = item.icon;
            return (
              <li
                key={`${item.title}-${item.company}`}
                data-reveal
                style={tone(item.field)}
                className={`role-card grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 p-4 md:p-6 ${index === 0 ? "lg:col-span-2" : ""}`}
              >
                <span aria-hidden className="role-icon grid size-12 place-items-center rounded-full md:size-14">
                  <Icon className="size-5 md:size-6" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-semibold text-(--tone)">{item.period}</p>
                  <h3 className="item-title mt-1">{item.title}</h3>
                  <p className="mt-1 font-semibold">{item.company}</p>
                  <p className="mt-2 text-ink-2">{item.description}</p>
                  {index === 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Companies in the group">
                      {groupCompanies.map((company) => (
                        <li key={company.name} className="grid size-11 place-items-center rounded-full bg-(--plate) md:size-13">
                          <img
                            src={company.logo}
                            alt={company.name}
                            title={company.name}
                            loading="lazy"
                            className="max-h-[66%] max-w-[72%] object-contain"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.years && (
                    <span aria-hidden className="mt-3 block h-1.5 rounded-full bg-rule">
                      <span
                        className="grow block h-full rounded-full bg-(--tone)"
                        style={{ width: `${(item.years / longest) * 100}%` }}
                      />
                    </span>
                  )}
                  {item.details && (
                    <button
                      type="button"
                      onClick={() => setOpen(item)}
                      aria-haspopup="dialog"
                      className="focus-mark mt-2 flex min-h-10 cursor-pointer items-center gap-2 font-semibold text-(--tone)"
                    >
                      <Plus className="size-4" aria-hidden />
                      What I did there
                      <span className="sr-only">, {item.company}</span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <h3 className="item-title mt-12">Qualifications and languages</h3>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-5">
          {[
            ...qualifications,
            {
              name: `${personalInfo.languages.length} languages`,
              icon: Languages,
              detail: personalInfo.languages.join(", "),
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.name} data-reveal style={toneAt(index)} className="max-lg:last:col-span-2">
                <dt className="flex items-center gap-2.5 font-semibold">
                  <Icon className="size-5 shrink-0 text-(--tone)" strokeWidth={1.75} aria-hidden />
                  {item.name}
                </dt>
                <dd className="mt-1 text-ink-2">{item.detail}</dd>
              </div>
            );
          })}
        </dl>
      </div>
      <Next href="#work">Projects</Next>
      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.title ?? "Role"}>
        {open && (
          <div style={tone(open.field, "band")}>
            <p className="pr-12 font-semibold text-(--tone)">{open.period}</p>
            <h2 className="mt-1 pr-12 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-medium leading-tight tracking-[-0.02em]">
              {open.title}
            </h2>
            <p className="mt-1 text-lg font-semibold">{open.company}</p>
            <ul className="mt-6 grid gap-3 border-t border-band-rule pt-6">
              {open.details?.map((detail, index) => (
                <li
                  key={detail}
                  className="popup-item flex gap-3"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Check className="mt-0.5 size-5 shrink-0 text-(--tone)" aria-hidden />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </section>
  );
}
