import { useState } from "react";
import caseSheet from "@/assets/crm/case-sheet.webp";
import charts from "@/assets/crm/charts.webp";
import dashboard from "@/assets/crm/dashboard.webp";
import papers from "@/assets/crm/papers.webp";
import phone from "@/assets/crm/phone.webp";
import reports from "@/assets/crm/reports.webp";
import tasks from "@/assets/crm/tasks.webp";

// Taken from a separate sample copy. Never replace these with the live system.
const SCREENS = [
  { name: "Dashboard", shows: "What needs attention today", image: dashboard },
  { name: "Charts", shows: "Cases, approvals, countries and money by month", image: charts },
  { name: "Case Sheet", shows: "One long form for the whole case, saved while typing", image: caseSheet },
  { name: "First tasks", shows: "Five tasks with dates, given when a case opens", image: tasks },
  { name: "Papers", shows: "One folder for each client, with a ZIP download", image: papers },
  { name: "Reports", shows: "Who wrote a report, and who is waiting for an answer", image: reports },
  { name: "On a phone", shows: "The same dashboard on a small screen", image: phone },
];

export function CrmScreens() {
  const [shown, setShown] = useState(SCREENS[0]!);
  return (
    <figure>
      <div className="metal-frame">
        <img
          src={shown.image}
          alt={`${shown.name}: ${shown.shows}`}
          width={1440}
          height={900}
          className="aspect-[16/10] w-full rounded-[calc(0.5rem-2px)] bg-band object-contain"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a screen">
        {SCREENS.map((screen) => (
          <button
            key={screen.name}
            type="button"
            onClick={() => setShown(screen)}
            aria-pressed={screen === shown}
            className={`btn min-h-11 px-4 py-1.5 ${screen === shown ? "btn-brass" : "btn-glass"}`}
          >
            {screen.name}
          </button>
        ))}
      </div>
      <figcaption className="mt-3" aria-live="polite">
        {shown.shows}. Every person and number here is invented.
      </figcaption>
    </figure>
  );
}
