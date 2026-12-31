import { Mark } from "@/components/fx/Backdrop";
import { Next } from "@/components/site/Next";
import { NoSource, OneMoreQuestion, SameFileAgain, TaskWithoutOwner } from "@/components/site/StoryVisuals";

// The problem, before any claim about the answer. These are everyday
// situations, not reports about a named company or person.
const SCENES = [
  {
    field: "Business",
    before: "The meeting ends and everyone agrees. On Monday,",
    turn: "nobody knows whose job it was.",
    Visual: TaskWithoutOwner,
  },
  {
    field: "Technology",
    before: "The software is new. The old problem is still there,",
    turn: "only faster.",
    Visual: SameFileAgain,
  },
  {
    field: "People",
    before: "The answer was memorised perfectly. Then the interviewer",
    turn: "asked one more question.",
    Visual: OneMoreQuestion,
  },
  {
    field: "Ideas",
    before: "Everybody shared it.",
    turn: "Nobody asked where it came from.",
    Visual: NoSource,
  },
];

export function Story() {
  return (
    <section id="story" className="section" aria-labelledby="story-title">
      <div className="shell">
        <h2 id="story-title" data-reveal className="section-title">
          You have seen this happen.
        </h2>
        <ol className="mt-14 grid gap-20 lg:mt-20 lg:gap-28">
          {SCENES.map((scene) => (
            <li key={scene.field} className="scene grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-semibold text-emerald">{scene.field}</p>
                <p className="mt-3 max-w-[22ch] font-display text-[clamp(1.875rem,4.2vw,3.75rem)] font-medium leading-[1.12] tracking-[-0.025em]">
                  {scene.before} <Mark>{scene.turn}</Mark>
                </p>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end lg:w-full">
                <scene.Visual />
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="shell mt-20 lg:mt-32">
        <hr className="metal-rule" />
        <div data-reveal className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <p className="section-title lg:col-span-7">Four rooms. The same gap between them.</p>
          <p className="self-end text-lg leading-relaxed text-ink-2 lg:col-span-5">
            One person knows the business, another builds the tool, a third has to use it. Each does
            their part well, and something still gets lost on the way across. That crossing is where
            I work.
          </p>
        </div>
        <Next href="#now">What does that work look like today?</Next>
      </div>
    </section>
  );
}
