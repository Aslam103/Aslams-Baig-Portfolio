import { ConnectField } from "@/components/fx/ConnectField";
import { Backdrop, Mark } from "@/components/fx/Backdrop";
import { GroupMap } from "@/components/site/GroupMap";
import { Next } from "@/components/site/Next";
import companiesModel from "@/assets/bg-companies-model.webp";

export function Now() {
  return (
    <section
      id="now"
      className="band-open section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)] [--mark-strength:45%]"
      aria-labelledby="now-title"
    >
      <Backdrop image={companiesModel} className="-z-10 opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-band via-band/70 to-band/30" />
      <ConnectField labels={false} className="-z-10" />
      <div className="metal-rule absolute inset-x-0 top-0 opacity-70" />
      <div className="shell grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="lg:col-span-6">
          <h2 id="now-title" className="section-title">
            Today I coordinate across <Mark>approximately 15 companies</Mark> in the Capital Group.
          </h2>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-band-ink-2">
            I work with their teams and leadership to keep shared projects moving. My role is
            coordination; decisions rest with the group&rsquo;s leadership.
          </p>
        </div>
        <div className="lg:col-span-6">
          <GroupMap />
        </div>
      </div>
      <Next href="#experience">Experience</Next>
    </section>
  );
}
