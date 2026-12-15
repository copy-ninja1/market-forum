import { Icon, type IconName } from "@/components/ui/Icon";

type StatCardTone = "brand" | "neutral" | "success" | "warning" | "danger";

const TONE_CLASSES: Record<StatCardTone, string> = {
  brand: "bg-brand-50 text-brand-700 ring-brand-100",
  neutral: "bg-surface-subtle text-campus-ink/75 ring-line",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  warning: "bg-amber-50 text-amber-700 ring-amber-100",
  danger: "bg-red-50 text-red-700 ring-red-100",
};

type StatCardProps = {
  readonly label: string;
  readonly value: string | number;
  readonly hint?: string;
  readonly icon?: IconName;
  readonly tone?: StatCardTone;
};

export function StatCard({ label, value, hint, icon, tone = "neutral" }: StatCardProps) {
  return (
    <article className="panel flex items-start justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-5 sm:py-4">
      <div className="min-w-0">
        <p className="meta-label text-[11px] sm:text-xs">{label}</p>
        <p className="font-display mt-1.5 text-xl tabular-nums tracking-tight text-campus-ink sm:mt-2 sm:text-[1.75rem]">
          {value}
        </p>
        {hint ? (
          <p className="mt-0.5 text-[11px] leading-snug text-campus-ink/60 sm:mt-1 sm:text-sm sm:leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>
      {icon ? (
        <span
          aria-hidden
          className={`hidden size-9 shrink-0 items-center justify-center rounded-lg ring-1 sm:inline-flex sm:size-10 ${TONE_CLASSES[tone]}`}
        >
          <Icon className="size-5" name={icon} />
        </span>
      ) : null}
    </article>
  );
}
