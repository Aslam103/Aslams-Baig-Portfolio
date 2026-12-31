import { useState } from "react";
import { Play } from "lucide-react";
import { Backdrop } from "@/components/fx/Backdrop";
import { Modal } from "@/components/fx/Modal";
import { channels } from "@/data/channels";
import { Next } from "@/components/site/Next";
import libraryArches from "@/assets/bg-library-arches.webp";

export function Ideas() {
  const [playing, setPlaying] = useState<(typeof channels)[number] | null>(null);

  return (
    <section
      id="ideas"
      className="section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)]"
      aria-labelledby="ideas-title"
    >
      <Backdrop image={libraryArches} className="-z-10 opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-band/40 via-band/60 to-band" />
      <div className="shell">
        <h2 id="ideas-title" data-reveal className="section-title max-w-[20ch]">
          A question, a real source, and the other side.
        </h2>
        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-8">
          {channels.map((channel, index) => (
            <article key={channel.name} data-reveal className={index === 1 ? "md:mt-24" : ""}>
              <button
                type="button"
                onClick={() => setPlaying(channel)}
                aria-label={`Play video: ${channel.video.title}`}
                className="focus-mark group block w-full cursor-pointer text-left"
              >
                <span className="metal-frame relative block">
                  <img
                    src={channel.video.image}
                    alt=""
                    width={1000}
                    height={562}
                    loading="lazy"
                    className="aspect-video w-full rounded-[calc(0.5rem-2px)] object-cover"
                  />
                  <span className="glass absolute bottom-4 left-4 grid size-14 place-items-center rounded-full border border-band-ink/40 group-hover:text-brass">
                    <Play className="size-5 fill-current" aria-hidden />
                  </span>
                </span>
                <span className="mt-3 block text-band-ink-2 group-hover:text-band-ink">
                  {channel.video.title}
                </span>
              </button>
              <h3 className="mt-8 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-tight tracking-[-0.02em]">
                {channel.name}
              </h3>
              <p className="mt-2 text-xl">{channel.tagline}</p>
              <p className="mt-4 max-w-[46ch] leading-relaxed text-band-ink-2">{channel.description}</p>
              <p className="mt-5">
                <a className="link font-semibold" href={channel.url} target="_blank" rel="noreferrer">
                  Open the {channel.name} channel
                </a>
              </p>
            </article>
          ))}
        </div>
        <Next href="#experience">How does a computer teacher end up coordinating a group?</Next>
      </div>
      <Modal open={playing !== null} onClose={() => setPlaying(null)} label={playing?.video.title ?? "Video"} wide>
        {playing && (
          <>
            <h2 className="pr-12 font-display text-2xl font-medium leading-tight">{playing.video.title}</h2>
            <iframe
              className="mt-6 aspect-video w-full rounded-md"
              src={`https://www.youtube-nocookie.com/embed/${playing.video.id}?autoplay=1&rel=0`}
              title={playing.video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <p className="mt-5">
              <a
                className="link font-semibold"
                href={`https://www.youtube.com/watch?v=${playing.video.id}`}
                target="_blank"
                rel="noreferrer"
              >
                Watch on YouTube instead
              </a>
            </p>
          </>
        )}
      </Modal>
    </section>
  );
}
