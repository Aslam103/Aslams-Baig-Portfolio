import { Backdrop, Mark } from "@/components/fx/Backdrop";
import { GroupMap } from "@/components/site/GroupMap";
import { Next } from "@/components/site/Next";
import companiesModel from "@/assets/bg-companies-model.webp";

export function Now() {
  return (
    <section
      id="now"
      className="section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)] [--mark-strength:45%]"
      aria-labelledby="now-title"
    >
      <Backdrop image={companiesModel} className="-z-10 opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-band via-band/70 to-band/30" />
      <div className="metal-rule absolute inset-x-0 top-0 opacity-70" />
      <div className="shell grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="lg:col-span-7">
          <h2 id="now-title" className="section-title">
            Today I coordinate across <Mark>approximately 15 companies</Mark> in the Capital Group.
          </h2>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-band-ink-2">
            I work with their teams and leadership to keep shared projects moving. My role is
            coordination; decisions rest with the group&rsquo;s leadership.
          </p>
        </div>
        <div data-reveal className="lg:col-span-5">
          <GroupMap />
        </div>
      </div>
      <div className="shell">
        <Next href="#fields">How do four fields fit into one job?</Next>
      </div>
    </section>
  );
}
