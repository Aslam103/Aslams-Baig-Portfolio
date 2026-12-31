import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

// Native <dialog>: focus trap, Escape and focus return come from the browser.
export function Modal({
  open,
  onClose,
  label,
  wide = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      className={`popup ${wide ? "popup-wide" : ""}`}
    >
      {open && (
        <div className="relative p-6 md:p-10">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className="focus-mark absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-sm text-band-ink-2 hover:text-band-ink"
          >
            <X className="size-6" aria-hidden />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
