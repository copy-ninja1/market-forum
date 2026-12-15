import { Link } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";

export type BreadcrumbItem = {
  readonly label: string;
  readonly to?: string;
};

type BreadcrumbsProps = {
  readonly items: readonly BreadcrumbItem[];
  readonly className?: string;
};

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-campus-ink/60">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 ? (
                <Icon className="size-3.5 shrink-0 text-campus-ink/35" name="chevronRight" />
              ) : null}
              {item.to && !isLast ? (
                <Link
                  className="rounded-sm transition hover:text-campus-ink"
                  to={item.to}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={`max-w-[16rem] truncate ${isLast ? "font-medium text-campus-ink" : ""}`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
