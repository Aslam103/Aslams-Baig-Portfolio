import { Mark } from "@/components/fx/Backdrop";
import { Next } from "@/components/site/Next";
import { fields, work, type FieldId } from "@/data/fields";

const COLUMNS = "lg:grid lg:grid-cols-[minmax(0,5fr)_repeat(4,minmax(0,1.6fr))_minmax(0,1.4fr)] lg:items-center";

export function FieldMap({
  selected,
  onSelect,
}: {
  selected: FieldId | null;
  onSelect: (field: FieldId | null) => void;
}) {
  const current = fields.find((field) => field.id === selected);

  return (
    <section id="fields" className="section" aria-labelledby="fields-title">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="fields-title" data-reveal className="section-title lg:col-span-7">
            Most of my work sits <Mark>where these fields meet</Mark>.
          </h2>
          <p
            aria-live="polite"
            className="min-h-[6.5rem] self-end text-lg leading-relaxed text-ink-2 lg:col-span-5"
          >
            {current
              ? `${current.title}. ${current.description}`
              : "Choose a field to see the work that draws on it, and which other fields that work brings in."}
          </p>
        </div>

        <div className={`mt-10 lg:mt-14 ${COLUMNS}`}>
          <span className="max-lg:hidden" />
          <div
            role="group"
            aria-label="Filter work by field"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:contents"
          >
            {fields.map((field) => (
              <button
                key={field.id}
                type="button"
                aria-pressed={selected === field.id}
                onClick={() => onSelect(selected === field.id ? null : field.id)}
                className="focus-mark min-h-12 cursor-pointer rounded-sm border border-rule px-2 font-semibold hover:bg-paper-2 aria-pressed:border-emerald aria-pressed:bg-emerald aria-pressed:text-emerald-ink lg:mx-1"
              >
                {field.word}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-6 border-t border-rule">
          {work.map((item) => {
            const muted = selected !== null && !item.fields.includes(selected);
            const words = fields.filter((field) => item.fields.includes(field.id));
            return (
              <li
                key={item.title}
                data-reveal
                className={`relative border-b border-rule py-5 ${COLUMNS} ${muted ? "opacity-55" : ""}`}
              >
                <div className="pr-6">
                  <h3 className="item-title">
                    <a href={item.href} className="focus-mark hover:text-emerald">
                      {item.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-ink-2">{item.detail}</p>
                  <p className="mt-2 text-sm font-semibold text-emerald lg:sr-only">
                    {words.map((field) => field.word).join(", ")}
                  </p>
                </div>
                {fields.map((field) => (
                  <span key={field.id} aria-hidden className="hidden justify-center lg:flex">
                    {item.fields.includes(field.id) ? (
                      <span
                        className={`grow h-2 w-full rounded-full ${selected === null || selected === field.id ? "bg-(image:--metal-emerald)" : "bg-ink-2"}`}
                      />
                    ) : (
                      <span className="h-px w-full bg-rule" />
                    )}
                  </span>
                ))}
                <p className="mt-2 text-ink-2 lg:mt-0 lg:text-right">{item.status}</p>
              </li>
            );
          })}
        </ul>
        <Next href="#work">Which problems, exactly?</Next>
      </div>
    </section>
  );
}
