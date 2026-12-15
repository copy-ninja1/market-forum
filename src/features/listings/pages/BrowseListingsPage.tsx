import { Button } from "@heroui/react";
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ErrorState } from "@/components/ui/ErrorState";
import { SORT_LABELS } from "@/constants/listing.constants";
import { ROUTES } from "@/constants/route.constants";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { ListingFilters, ListingSortSelect } from "@/features/listings/components/ListingFilters";
import { ListingGrid } from "@/features/listings/components/ListingGrid";
import { ListingSearch } from "@/features/listings/components/ListingSearch";
import { useListings } from "@/features/listings/hooks/useListings";
import type { ListingFilters as ListingFiltersState } from "@/features/listings/types/listing.interfaces";
import type { ListingAvailabilityFilter, ListingSortOption } from "@/features/listings/types/listing.types";
import { useDebounce } from "@/hooks/useDebounce";
import { browsePageSeo, DocumentHead, useSiteSeoConfig } from "@/seo";

const AVAILABILITY_LABELS: Record<ListingAvailabilityFilter, string> = {
  active: "Available",
  sold: "Sold",
  unavailable: "Unavailable",
  all: "All public",
};

function formatResultCount(count: number, hasMore: boolean): string {
  const noun = count === 1 ? "listing" : "listings";
  return hasMore ? `Showing ${count} ${noun}` : `${count} ${noun}`;
}

type ActiveChip = {
  readonly key: string;
  readonly label: string;
  readonly onRemove: () => void;
};

export function BrowseListingsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { appName, siteUrl } = useSiteSeoConfig();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("q") ?? "");
  const [categoryId, setCategoryId] = useState("");
  const [availability, setAvailability] = useState<ListingAvailabilityFilter>("active");
  const [sort, setSort] = useState<ListingSortOption>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 300);
  const { categories, isLoading: isCategoriesLoading, error: categoriesError } = useCategories();

  const filters = useMemo<ListingFiltersState>(
    () => ({
      searchTerm: debouncedSearch,
      categoryId: categoryId || undefined,
      availability,
      sort,
    }),
    [availability, categoryId, debouncedSearch, sort],
  );

  const { listings, hasMore, isLoading, isLoadingMore, error, loadMore, reload } = useListings(filters);

  const selectedCategory = categories.find((category) => category.id === categoryId);
  const activeFilterCount = (categoryId ? 1 : 0) + (availability !== "active" ? 1 : 0);
  const hasCustomFilters =
    searchTerm.trim().length > 0 || activeFilterCount > 0 || sort !== "newest";

  const resetFilters = () => {
    setSearchTerm("");
    setCategoryId("");
    setAvailability("active");
    setSort("newest");
  };

  const activeChips: ActiveChip[] = [];
  if (categoryId) {
    activeChips.push({
      key: "category",
      label: selectedCategory?.name ?? "Category",
      onRemove: () => setCategoryId(""),
    });
  }
  if (availability !== "active") {
    activeChips.push({
      key: "availability",
      label: AVAILABILITY_LABELS[availability],
      onRemove: () => setAvailability("active"),
    });
  }

  const resultLabel = isLoading
    ? "Loading the catalog…"
    : formatResultCount(listings.length, hasMore);

  return (
    <div className="space-y-6">
      <DocumentHead seo={browsePageSeo(siteUrl, appName, debouncedSearch || undefined)} />

      <header className="flex flex-col gap-5 border-b border-campus-ink/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Catalog</p>
          <h1 className="font-display mt-2 text-4xl tracking-tight text-campus-ink md:text-5xl">
            Listings
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-campus-ink/75 md:text-base">
            Search active campus listings, narrow by category and availability,
            and open a listing for price, condition, and seller contact.
          </p>
        </div>
        <Button className="min-h-11" variant="primary" onPress={() => navigate(ROUTES.createListing)}>
          Post a listing
        </Button>
      </header>

      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-3 ring-1 ring-campus-ink/5 sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <ListingSearch
                placeholder="Search by title…"
                value={searchTerm}
                onChange={setSearchTerm}
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1 sm:w-52 sm:flex-none">
                <ListingSortSelect sort={sort} onSortChange={setSort} />
              </div>
              <Button
                aria-controls="browse-filters"
                aria-expanded={filtersOpen}
                className="min-h-11 lg:hidden"
                variant="secondary"
                onPress={() => setFiltersOpen((open) => !open)}
              >
                {filtersOpen ? "Hide filters" : "Filters"}
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
              </Button>
            </div>
          </div>

          {activeChips.length > 0 ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full bg-campus-mist/70 px-3 text-sm font-semibold text-campus-ink transition hover:bg-campus-mist"
                  type="button"
                  onClick={chip.onRemove}
                >
                  {chip.label}
                  <span aria-hidden>×</span>
                  <span className="sr-only">Remove filter</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside
            className={`${filtersOpen ? "block" : "hidden"} rounded-2xl bg-white p-4 ring-1 ring-campus-ink/5 lg:sticky lg:top-28 lg:block`}
            id="browse-filters"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="meta-label">Refine</h2>
              {hasCustomFilters ? (
                <button
                  className="rounded-sm text-sm font-semibold text-campus-ink underline-offset-4 hover:underline"
                  type="button"
                  onClick={resetFilters}
                >
                  Clear all
                </button>
              ) : null}
            </div>
            <ListingFilters
              availability={availability}
              categories={categories}
              categoryId={categoryId}
              isCategoriesLoading={isCategoriesLoading}
              layout="stack"
              showSort={false}
              sort={sort}
              onAvailabilityChange={setAvailability}
              onCategoryChange={setCategoryId}
              onSortChange={setSort}
            />
            <Button
              fullWidth
              className="mt-4 min-h-11 lg:hidden"
              variant="primary"
              onPress={() => setFiltersOpen(false)}
            >
              Show results
            </Button>
          </aside>

          <section aria-label="Listing results" className="space-y-4">
            <div className="flex flex-col gap-2 rounded-2xl bg-white px-4 py-3 ring-1 ring-campus-ink/5 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className="text-sm font-semibold text-campus-ink">
                {resultLabel}
              </p>
              <p className="text-sm text-campus-ink/70">
                {AVAILABILITY_LABELS[availability]}
                {" · "}
                {selectedCategory?.name ?? "All categories"}
                {" · "}
                {SORT_LABELS[sort]}
              </p>
            </div>

            {categoriesError ? (
              <ErrorState
                message={categoriesError}
                retryLabel="Retry categories"
                onRetry={() => window.location.reload()}
              />
            ) : null}

            {error ? <ErrorState message={error} onRetry={() => void reload()} /> : null}

            <ListingGrid
              emptyDescription={
                hasCustomFilters
                  ? "No listings match these filters. Clear them or try another search."
                  : "Active listings will appear here as members post them."
              }
              emptyTitle={hasCustomFilters ? "No matching listings" : "No listings yet"}
              isLoading={isLoading}
              listings={listings}
            />

            {hasMore ? (
              <div className="flex justify-center pt-1">
                <Button
                  isDisabled={isLoadingMore}
                  variant="secondary"
                  onPress={() => void loadMore()}
                >
                  {isLoadingMore ? "Loading…" : "Load more"}
                </Button>
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
