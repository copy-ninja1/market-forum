import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type ModalProps = {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly description?: string;
  readonly children: ReactNode;
  readonly size?: "sm" | "md" | "lg";
  readonly className?: string;
};

const SIZE_CLASSES = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
} as const;

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  className = "",
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        aria-hidden
        className="modal-overlay absolute inset-0 bg-campus-ink/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        aria-describedby={description ? descriptionId : undefined}
        aria-labelledby={titleId}
        aria-modal="true"
        className={`modal-sheet relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-line bg-white shadow-2xl sm:max-h-[92dvh] sm:rounded-2xl ${SIZE_CLASSES[size]} ${className}`.trim()}
        role="dialog"
      >
        <div aria-hidden className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-campus-ink/15 sm:hidden" />
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-3 sm:px-6 sm:pb-4 sm:pt-4">
          <div className="min-w-0">
            <h2 className="font-display text-lg text-campus-ink" id={titleId}>
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-sm leading-relaxed text-campus-ink/65" id={descriptionId}>
                {description}
              </p>
            ) : null}
          </div>
          <button
            ref={closeButtonRef}
            aria-label="Close dialog"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line text-campus-ink/70 transition hover:bg-surface-subtle hover:text-campus-ink active:scale-95 sm:size-9"
            type="button"
            onClick={onClose}
          >
            <Icon className="size-4" name="x" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 sm:pb-6">
          {children}
        </div>
      </div>
    </div>
  );
}
