import { ListingCard } from "@/features/listings/components/ListingCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { ListingGridProps } from "@/features/listings/types/listing.interfaces";

const SKELETON_COUNT = 6;

function ListingCardSkeleton() {
  return (
    <li aria-hidden className="overflow-hidden rounded-2xl bg-white ring-1 ring-campus-ink/5">
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="space-y-3 px-4 py-4">
        <div className="skeleton h-5 w-4/5 rounded-full" />
        <div className="skeleton h-4 w-3/5 rounded-full" />
      </div>
    </li>
  );
}

export function ListingGrid({
  listings,
  isLoading = false,
  emptyTitle = "No listings yet",
  emptyDescription = "Try adjusting filters or check back soon for new posts.",
  emptyAction,
}: ListingGridProps) {
  if (isLoading && listings.length === 0) {
    return (
      <div role="status" aria-live="polite" aria-busy="true">
        <span className="sr-only">Loading listings…</span>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <ListingCardSkeleton key={index} />
          ))}
        </ul>
      </div>
    );
  }

  if (!isLoading && listings.length === 0) {
    return (
      <EmptyState action={emptyAction} description={emptyDescription} title={emptyTitle} />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}
