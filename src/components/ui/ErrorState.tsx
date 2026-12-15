import { Button } from "@heroui/react";
import { Icon } from "@/components/ui/Icon";
import type { ErrorStateProps } from "@/components/ui/ui.interfaces";

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  retryLabel = "Try again",
  className,
}: ErrorStateProps) {
  return (
    <section
      className={`panel flex flex-col items-center px-6 py-10 text-center sm:py-12 ${className ?? ""}`.trim()}
      role="alert"
    >
      <span
        aria-hidden
        className="inline-flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100"
      >
        <Icon className="size-6" name="alertTriangle" />
      </span>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-red-600">
        Needs attention
      </p>
      <h2 className="font-display mt-1 text-xl tracking-tight text-campus-ink sm:text-2xl">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-campus-ink/65">{message}</p>
      {onRetry ? (
        <Button className="mt-5 min-h-10" variant="primary" onPress={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </section>
  );
}
