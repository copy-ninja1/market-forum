import { EmptyState } from "@/components/ui/EmptyState";
import { ListingCard } from "@/features/listings/components/ListingCard";
import { ListingRow } from "@/features/listings/components/ListingRow";
import type { ListingGridProps } from "@/features/listings/types/listing.interfaces";

const SKELETON_COUNT = 6;

function ListingCardSkeleton() {
  return (
    <li aria-hidden className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-5 w-2/5 rounded-md" />
        <div className="skeleton h-4 w-5/6 rounded-md" />
        <div className="skeleton h-3 w-3/5 rounded-md" />
      </div>
    </li>
  );
}

function ListingRowSkeleton() {
  return (
    <li
      aria-hidden
      className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 sm:flex-row sm:items-center"
    >
      <div className="skeleton aspect-[4/3] w-full shrink-0 rounded-lg sm:size-28" />
      <div className="flex-1 space-y-2.5">
        <div className="skeleton h-5 w-1/2 rounded-md" />
        <div className="skeleton h-4 w-4/5 rounded-md" />
        <div className="skeleton h-3 w-2/5 rounded-md" />
      </div>
      <div className="skeleton h-6 w-24 rounded-md" />
    </li>
  );
}

export function ListingGrid({
  listings,
  isLoading = false,
  view = "grid",
  emptyTitle = "No listings yet",
  emptyDescription = "Try adjusting filters or check back soon for new posts.",
  emptyAction,
}: ListingGridProps) {
  if (isLoading && listings.length === 0) {
    return (
      <div role="status" aria-live="polite" aria-busy="true">
        <span className="sr-only">Loading listings…</span>
        <ul
          className={
            view === "list"
              ? "space-y-3"
              : "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
          }
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) =>
            view === "list" ? (
              <ListingRowSkeleton key={index} />
            ) : (
              <ListingCardSkeleton key={index} />
            ),
          )}
        </ul>
      </div>
    );
  }

  if (!isLoading && listings.length === 0) {
    return (
      <EmptyState
        action={emptyAction}
        description={emptyDescription}
        icon="search"
        title={emptyTitle}
      />
    );
  }

  if (view === "list") {
    return (
      <ul className="space-y-3">
        {listings.map((listing) => (
          <li key={listing.id}>
            <ListingRow listing={listing} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}
