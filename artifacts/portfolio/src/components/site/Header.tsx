import { useEffect, useRef, useState } from "react";
import { Briefcase, FileText, FolderKanban, GraduationCap, Mail, Network, Play, Wrench } from "lucide-react";
import { ThemePicker } from "@/components/site/ThemePicker";
import { QuickView } from "@/components/site/QuickView";
import { personalInfo } from "@/data/personalInfo";

const LINKS = [
  { label: "Group", id: "now", icon: Network },
  { label: "Experience", id: "experience", icon: Briefcase },
  { label: "Projects", id: "work", icon: FolderKanban },
  { label: "Skills", id: "tools", icon: Wrench },
  { label: "Teaching", id: "teaching", icon: GraduationCap },
  { label: "Videos", id: "ideas", icon: Play },
  { label: "Résumé", id: "documents", icon: FileText },
  { label: "Contact", id: "contact", icon: Mail },
];

function useCurrentSection() {
  const [current, setCurrent] = useState("top");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-30% 0px -70% 0px" },
    );
    for (const id of ["top", ...LINKS.map((link) => link.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}

export function Header() {
  const current = useCurrentSection();
  const list = useRef<HTMLUListElement>(null);

  // Keep the button of the section being read inside the sliding row.
  useEffect(() => {
    const row = list.current;
    const link = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row) return;
    row.scrollTo({
      left: link ? link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2 : 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [current]);

  return (
    <header className="glass sticky top-0 z-40 -mb-(--header) h-(--header) text-band-ink [--focus:var(--band-ink)]">
      <a href="#main" className="btn absolute left-4 top-2 z-50 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <div className="shell flex h-full flex-wrap content-center items-center justify-between gap-x-3 xl:flex-nowrap xl:gap-6">
        <a
          href="#top"
          className="focus-mark whitespace-nowrap font-display text-lg font-medium sm:text-xl"
          data-testid="link-home"
        >
          {personalInfo.name}
        </a>
        <nav aria-label="Main" className="order-last -mx-5 w-[calc(100%+2.5rem)] md:-mx-10 md:w-[calc(100%+5rem)] xl:order-none xl:mx-0 xl:ml-auto xl:w-auto">
          <ul ref={list} className="jump-row relative flex gap-1.5 overflow-x-auto px-5 py-1 md:px-10 xl:px-0">
            {LINKS.map((link) => (
              <li key={link.id} className="shrink-0">
                <a
                  href={`#${link.id}`}
                  aria-current={current === link.id ? "true" : undefined}
                  className="focus-mark flex min-h-10 items-center gap-1.5 rounded-full border border-band-rule px-3.5 text-band-ink-2 hover:border-brass hover:text-band-ink aria-[current]:border-transparent aria-[current]:bg-(image:--metal) aria-[current]:font-semibold aria-[current]:text-band xl:border-transparent xl:px-3"
                >
                  <link.icon className="size-4 xl:hidden" aria-hidden />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <QuickView />
          <ThemePicker className="focus-mark -mr-2 grid size-11 cursor-pointer place-items-center rounded-sm text-band-ink-2 hover:text-band-ink" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-band-rule/60">
        <div className="progress metal-rule h-full" />
      </div>
    </header>
  );
}
