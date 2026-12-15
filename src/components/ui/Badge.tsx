import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

const TONE_STYLES: Record<BadgeTone, string> = {
  neutral: "border-line bg-surface-subtle text-campus-ink/80",
  brand: "border-brand-200 bg-brand-50 text-brand-700",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  danger: "border-red-200 bg-red-50 text-red-700",
  info: "border-sky-200 bg-sky-50 text-sky-700",
};

const DOT_STYLES: Record<BadgeTone, string> = {
  neutral: "bg-campus-ink/45",
  brand: "bg-brand-600",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500",
};

type BadgeProps = {
  readonly tone?: BadgeTone;
  readonly dot?: boolean;
  readonly children: ReactNode;
  readonly className?: string;
};

export function Badge({ tone = "neutral", dot = false, children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 ${TONE_STYLES[tone]} ${className}`.trim()}
    >
      {dot ? <span aria-hidden className={`size-1.5 rounded-full ${DOT_STYLES[tone]}`} /> : null}
      {children}
    </span>
  );
}
