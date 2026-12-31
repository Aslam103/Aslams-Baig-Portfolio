// A quiet picture behind a section, tied to what the section is about.
export function Backdrop({ image, className = "" }: { image: string; className?: string }) {
  return (
    <img
      src={image}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`backdrop pointer-events-none absolute inset-0 size-full object-cover ${className}`}
    />
  );
}

export function Mark({ children }: { children: string }) {
  return <span className="marked">{children}</span>;
}
