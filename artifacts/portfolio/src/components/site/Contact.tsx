import { useState } from "react";
import { ConnectField } from "@/components/fx/ConnectField";
import { personalInfo } from "@/data/personalInfo";
import { socialLinks } from "@/data/socialLinks";

export function Contact() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied("Email address copied.");
    } catch {
      setCopied("Copying is blocked here. Please select the address instead.");
    }
  };

  return (
    <section
      id="contact"
      className="section relative isolate overflow-clip bg-band text-band-ink [--focus:var(--band-ink)]"
      aria-labelledby="contact-title"
    >
      <div className="hero-ground absolute inset-0 -z-10" />
      <ConnectField labels={false} className="-z-10" />
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <h2 id="contact-title" data-reveal className="section-title max-w-[16ch]">
            What keeps getting lost between your teams?
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-band-ink-2">
            Tell me about it. I am open to mentoring, consulting and collaboration, and email works best.
          </p>
          <div className="mt-10 flex min-h-12 flex-wrap items-center gap-x-6 gap-y-4">
            {revealed ? (
              <>
                <a
                  className="link break-all font-display text-[clamp(1.25rem,3vw,2rem)] font-medium"
                  href={`mailto:${personalInfo.email}`}
                  data-testid="btn-mailto"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={() => void copy()}
                  className="link min-h-11 cursor-pointer font-semibold"
                  data-testid="btn-copy-email"
                >
                  Copy
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="btn btn-brass"
                data-testid="button-reveal-contact"
              >
                Show email address
              </button>
            )}
          </div>
          <p role="status" className="mt-3 min-h-6 text-band-ink-2">
            {copied}
          </p>
        </div>

        <ul className="grid content-start gap-4 text-lg lg:col-span-4 lg:pt-3">
          {socialLinks.map((link) => (
            <li key={link.url}>
              <a className="link" href={link.url} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-band pb-10 text-band-ink-2">
      <div className="shell flex flex-wrap justify-between gap-4 border-t border-band-rule pt-6">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}
        </p>
        <p>{personalInfo.location}</p>
      </div>
      <p className="shell mt-6 text-sm">
        Background photographs from Wikimedia Commons, cropped and shown in grey: architectural model
        by Robert-brook (CC0),{" "}
        <a
          className="link"
          href="https://commons.wikimedia.org/wiki/File:13-11-02-olb-by-RalfR-03.jpg"
          target="_blank"
          rel="noreferrer"
        >
          library
        </a>{" "}
        by Ralf Roletschek (
        <a className="link" href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">
          CC BY 3.0
        </a>
        ),{" "}
        <a
          className="link"
          href="https://commons.wikimedia.org/wiki/File:Writing_in_a_notebook_with_a_feather_pen_while_enjoying_coffee_at_a_desk_surrounded_by_flowers.jpg"
          target="_blank"
          rel="noreferrer"
        >
          writing hands
        </a>{" "}
        by Shixart1985 (
        <a className="link" href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
          CC BY 2.0
        </a>
        ).
      </p>
    </footer>
  );
}
