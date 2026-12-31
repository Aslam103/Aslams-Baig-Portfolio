import type { CSSProperties } from "react";
import type { FieldId } from "@/data/fields";

const ORDER: FieldId[] = ["technology", "ideas", "business", "people"];

/** Each field keeps one colour everywhere. "band" is for the dark sections. */
export function tone(field: FieldId, ground: "paper" | "band" = "paper"): CSSProperties {
  return { "--tone": `var(--${ground === "band" ? "lit" : "tone"}-${field})` } as CSSProperties;
}

/** The same four colours in turn, for lists that belong to no single field. */
export const toneAt = (index: number, ground: "paper" | "band" = "paper") =>
  tone(ORDER[index % ORDER.length]!, ground);
