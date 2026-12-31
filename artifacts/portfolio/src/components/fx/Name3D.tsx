import type { CSSProperties } from "react";

const DEPTH = 14;

// Real extruded letters: copies of the word stacked in depth, brass in front.
export function Name3D({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="name-3d">
      {Array.from({ length: DEPTH }, (_, index) => (
        <span key={index} className="name-3d-side" style={{ "--z": index + 1 } as CSSProperties}>
          {children}
        </span>
      ))}
      <span className="metal-text metal-sheen name-3d-face">{children}</span>
    </span>
  );
}
