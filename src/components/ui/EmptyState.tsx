import { Icon } from "@/components/ui/Icon";
import type { EmptyStateProps } from "@/components/ui/ui.interfaces";

export function EmptyState({
  title,
  description,
  action,
  icon = "inbox",
  className,
}: EmptyStateProps) {
  return (
    <section
      className={`panel flex flex-col items-center px-6 py-12 text-center sm:py-14 ${className ?? ""}`.trim()}
    >
      <span
        aria-hidden
        className="inline-flex size-12 items-center justify-center rounded-xl bg-surface-subtle text-campus-ink/55 ring-1 ring-line"
      >
        <Icon className="size-6" name={icon} />
      </span>
      <h2 className="font-display mt-4 text-xl tracking-tight text-campus-ink sm:text-2xl">{title}</h2>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-campus-ink/65">{description}</p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </section>
  );
}
