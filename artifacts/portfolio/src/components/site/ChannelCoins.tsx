import { useEffect, useState, type CSSProperties } from "react";
import { Modal } from "@/components/fx/Modal";
import { channels } from "@/data/channels";

type Channel = (typeof channels)[number];

// The channel's own three-second logo animation, silent.
function LogoFilm({ channel, className = "" }: { channel: Channel; className?: string }) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <video
      key={channel.name}
      ref={(film) => {
        // Reduced motion shows the finished logo instead of playing it.
        if (still && film) film.currentTime = 2.9;
      }}
      src={channel.film}
      autoPlay={!still}
      muted
      playsInline
      width={960}
      height={540}
      aria-hidden="true"
      className={`aspect-video w-full object-cover ${className}`}
    />
  );
}

function ChannelPopup({ channel, onClose }: { channel: Channel | null; onClose: () => void }) {
  return (
    <Modal open={channel !== null} onClose={onClose} label={channel?.name ?? "Channel"}>
      {channel && (
        <>
          <h2 className="pr-12 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-medium leading-tight">
            {channel.name}
          </h2>
          <LogoFilm channel={channel} className="mt-5 rounded-md" />
          <p className="mt-5 text-lg font-semibold">{channel.tagline}</p>
          <p className="mt-1 leading-relaxed text-band-ink-2">{channel.description}</p>
          <a className="btn btn-brass mt-6" href={channel.url} target="_blank" rel="noreferrer">
            Open on YouTube
          </a>
        </>
      )}
    </Modal>
  );
}

export function OrbitingChannels() {
  const [open, setOpen] = useState<Channel | null>(null);
  return (
    <>
      <div className="coin-orbit pointer-events-none absolute inset-0 z-[5]">
        {channels.map((channel, index) => (
          <div key={channel.name} className="coin-path" style={{ "--at": `${index * 180 + 90}deg` } as CSSProperties}>
            <button
              type="button"
              className="coin focus-mark"
              onClick={() => setOpen(channel)}
              aria-haspopup="dialog"
              aria-label={`${channel.name}, my YouTube channel`}
            >
              <img src={channel.logo} alt="" width={256} height={256} />
            </button>
          </div>
        ))}
      </div>
      <ChannelPopup channel={open} onClose={() => setOpen(null)} />
    </>
  );
}

// Once the portrait has scrolled away, the two logos wait in the corner.
export function CornerChannels() {
  const [shown, setShown] = useState(false);
  const [preview, setPreview] = useState<Channel | null>(null);
  const [open, setOpen] = useState<Channel | null>(null);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const seen = new IntersectionObserver(([entry]) => setShown(!entry?.isIntersecting));
    seen.observe(hero);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      {shown && (
        <div className="fixed bottom-20 right-4 z-30 flex flex-col items-end gap-3">
          {preview && (
            <div className="coin-preview pointer-events-none absolute bottom-0 right-[calc(100%+1rem)] w-64 overflow-hidden rounded-md shadow-lg max-sm:hidden">
              <LogoFilm channel={preview} />
            </div>
          )}
          {channels.map((channel, index) => (
            <button
              key={channel.name}
              type="button"
              className="coin corner-coin focus-mark size-11 sm:size-14"
              style={{ "--i": index } as CSSProperties}
              onClick={() => setOpen(channel)}
              onPointerEnter={() => setPreview(channel)}
              onPointerLeave={() => setPreview(null)}
              onFocus={() => setPreview(channel)}
              onBlur={() => setPreview(null)}
              aria-haspopup="dialog"
              aria-label={`${channel.name}, my YouTube channel`}
            >
              <img src={channel.logo} alt="" width={256} height={256} />
            </button>
          ))}
        </div>
      )}
      <ChannelPopup channel={open} onClose={() => setOpen(null)} />
    </>
  );
}
