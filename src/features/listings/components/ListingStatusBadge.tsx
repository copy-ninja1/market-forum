import { STATUS_LABELS } from "@/constants/listing.constants";
import type { ListingStatusBadgeProps } from "@/features/listings/types/listing.interfaces";

const STATUS_STYLES: Record<ListingStatusBadgeProps["status"], string> = {
  active: "bg-campus-leaf/10 text-campus-leaf-deep",
  sold: "bg-campus-copper/15 text-campus-copper-deep",
  unavailable: "bg-campus-ink/10 text-campus-ink",
  hidden: "bg-danger/10 text-danger",
};

export function ListingStatusBadge({ status, className }: ListingStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]} ${className ?? ""}`.trim()}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
