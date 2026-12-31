import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { personalInfo } from "@/data/personalInfo";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Teaching", href: "#teaching" },
  { label: "Ideas", href: "#ideas" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    const root = document.documentElement;
    const apply = () => {
      if (next) root.dataset.theme = "dark";
      else delete root.dataset.theme;
      flushSync(() => setDark(next));
    };
    try {
      localStorage.setItem("mab.theme", next ? "dark" : "light");
    } catch {
      // Private browsing: the choice lasts for this visit only.
    }
    if (typeof document.startViewTransition !== "function") {
      apply();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${box.left + box.width / 2}px`);
    root.style.setProperty("--ty", `${box.top + box.height / 2}px`);
    document.startViewTransition(apply);
  };

  return { dark, toggle };
}

const iconButton =
  "focus-mark grid size-11 cursor-pointer place-items-center rounded-sm text-band-ink-2 hover:text-band-ink";

export function Header() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="glass sticky top-0 z-40 -mb-[4.5rem] text-band-ink [--focus:var(--band-ink)]">
      <a
        href="#main"
        className="btn absolute left-4 top-2 z-50 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#top"
          className="focus-mark font-display text-xl font-medium"
          data-testid="link-home"
        >
          {personalInfo.name}
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-4 hidden gap-8 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-mark py-2 text-band-ink-2 hover:text-band-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className={iconButton}
            onClick={toggle}
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            data-testid="btn-theme-toggle"
          >
            {dark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
          </button>
          <button
            ref={menuButton}
            type="button"
            className={`${iconButton} -mr-3 lg:hidden`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            data-testid="btn-mobile-menu"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <div className="metal-rule h-px opacity-60" />

      <nav
        id="mobile-menu"
        aria-label="Main, small screens"
        hidden={!open}
        className="absolute inset-x-0 top-full bg-band lg:hidden"
      >
        <ul className="shell py-4">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-mark block py-3 font-display text-2xl font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
