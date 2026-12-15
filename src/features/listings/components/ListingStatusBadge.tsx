import { Badge, type BadgeTone } from "@/components/ui/Badge";
import type { ListingStatus } from "@/features/listings/types/listing.types";
import type { ListingStatusBadgeProps } from "@/features/listings/types/listing.interfaces";

const STATUS_TONES: Record<ListingStatus, BadgeTone> = {
  active: "success",
  sold: "warning",
  unavailable: "neutral",
  hidden: "danger",
};

const STATUS_LABELS: Record<ListingStatus, string> = {
  active: "Available",
  sold: "Sold",
  unavailable: "Unavailable",
  hidden: "Hidden",
};

export function ListingStatusBadge({ status, className }: ListingStatusBadgeProps) {
  return (
    <Badge className={className} dot tone={STATUS_TONES[status]}>
      {STATUS_LABELS[status]}
    </Badge>
  );
}
