import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Check, Moon, Palette, Sun } from "lucide-react";

const PALETTES = [
  { id: "aurora", name: "Aurora", swatch: "swatch-aurora" },
  { id: "emerald", name: "Emerald and gold", swatch: "swatch-emerald" },
  { id: "sunset", name: "Sunset", swatch: "swatch-sunset" },
];

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing: the choice lasts for this visit only.
  }
};

export function ThemePicker({ className }: { className: string }) {
  const [palette, setPalette] = useState(() => document.documentElement.dataset.palette ?? "aurora");
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

  // The new colours open in a circle from the pressed button.
  const change = (event: MouseEvent<HTMLButtonElement>, apply: () => void) => {
    if (typeof document.startViewTransition !== "function") {
      apply();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--tx", `${box.left + box.width / 2}px`);
    document.documentElement.style.setProperty("--ty", `${box.top + box.height / 2}px`);
    document.startViewTransition(() => flushSync(apply));
  };

  const pickPalette = (id: string) => (event: MouseEvent<HTMLButtonElement>) => {
    save("mab.palette", id);
    change(event, () => {
      document.documentElement.dataset.palette = id;
      setPalette(id);
    });
  };

  const toggleDark = (event: MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    save("mab.theme", next ? "dark" : "light");
    change(event, () => {
      if (next) document.documentElement.dataset.theme = "dark";
      else delete document.documentElement.dataset.theme;
      setDark(next);
    });
  };

  return (
    <>
      <button
        type="button"
        className={className}
        popoverTarget="theme-picker"
        aria-label="Colours"
        data-testid="btn-colours"
      >
        <Palette className="size-5" aria-hidden />
      </button>
      <div id="theme-picker" popover="auto" className="pop-card theme-picker p-3 text-band-ink">
        <div role="group" aria-label="Colour theme" className="grid gap-1">
          {PALETTES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={palette === item.id}
              onClick={pickPalette(item.id)}
              className="focus-mark flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-3 text-left hover:bg-band-rule/60 aria-pressed:font-semibold"
            >
              <span className={`size-7 rounded-full ${item.swatch}`} />
              <span className="grow">{item.name}</span>
              {palette === item.id && <Check className="size-4 text-brass" aria-hidden />}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleDark}
          data-testid="btn-theme-toggle"
          className="focus-mark mt-2 flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-md border border-band-rule px-3 hover:bg-band-rule/60"
        >
          {dark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
          {dark ? "Use light theme" : "Use dark theme"}
        </button>
      </div>
    </>
  );
}
