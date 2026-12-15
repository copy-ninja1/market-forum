const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

/**
 * Formats a timestamp as a short relative label for recent dates and a
 * compact calendar date for older ones (e.g. "3 hours ago", "Nov 12").
 */
export function formatRelativeDate(date: Date, locale = "en-US"): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const absDiffMs = Math.abs(diffMs);

  if (absDiffMs < MINUTE_MS) {
    return "Just now";
  }
  if (absDiffMs < HOUR_MS) {
    const minutes = Math.round(absDiffMs / MINUTE_MS);
    const label = `${minutes} min`;
    return diffMs >= 0 ? `${label} ago` : `in ${label}`;
  }
  if (absDiffMs < DAY_MS) {
    const hours = Math.round(absDiffMs / HOUR_MS);
    const label = `${hours} hour${hours === 1 ? "" : "s"}`;
    return diffMs >= 0 ? `${label} ago` : `in ${label}`;
  }
  if (absDiffMs < 7 * DAY_MS) {
    const days = Math.round(absDiffMs / DAY_MS);
    const label = `${days} day${days === 1 ? "" : "s"}`;
    return diffMs >= 0 ? `${label} ago` : `in ${label}`;
  }

  const sameYear = date.getFullYear() === now.getFullYear();
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  }).format(date);
}

/** Formats a date as "November 2026", used for profile join dates. */
export function formatMonthYear(date: Date, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function toDate(value: Date | { toDate: () => Date } | null | undefined): Date | null {
  if (!value) {
    return null;
  }
  if (value instanceof Date) {
    return value;
  }
  if (typeof value === "object" && "toDate" in value && typeof value.toDate === "function") {
    return value.toDate();
  }
  return null;
}
