import { Button } from "@heroui/react";
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { SORT_LABELS } from "@/constants/listing.constants";
import { ROUTES } from "@/constants/route.constants";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { useAuthGate } from "@/features/auth/hooks/useAuthGate";
import { ListingFilters, ListingSortSelect } from "@/features/listings/components/ListingFilters";
import { ListingGrid } from "@/features/listings/components/ListingGrid";
import { ListingSearch } from "@/features/listings/components/ListingSearch";
import { useListings } from "@/features/listings/hooks/useListings";
import type { ListingFilters as ListingFiltersState } from "@/features/listings/types/listing.interfaces";
import type {
  ListingAvailabilityFilter,
  ListingSortOption,
} from "@/features/listings/types/listing.types";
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
  const { requireAuth } = useAuthGate();
  const [searchParams] = useSearchParams();
  const { appName, siteUrl } = useSiteSeoConfig();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("q") ?? "");
  const [categoryId, setCategoryId] = useState("");
  const [availability, setAvailability] = useState<ListingAvailabilityFilter>("active");
  const [sort, setSort] = useState<ListingSortOption>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");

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

  const { listings, hasMore, isLoading, isLoadingMore, error, loadMore, reload } =
    useListings(filters);

  const selectedCategory = categories.find((category) => category.id === categoryId);
  const activeFilterCount =
    (searchTerm.trim() ? 1 : 0) +
    (categoryId ? 1 : 0) +
    (availability !== "active" ? 1 : 0);
  const hasCustomFilters =
    searchTerm.trim().length > 0 || activeFilterCount > 0 || sort !== "newest";

  const resetFilters = () => {
    setSearchTerm("");
    setCategoryId("");
    setAvailability("active");
    setSort("newest");
  };

  const activeChips: ActiveChip[] = [];
  if (searchTerm.trim()) {
    activeChips.push({
      key: "search",
      label: `Search: “${searchTerm.trim()}”`,
      onRemove: () => setSearchTerm(""),
    });
  }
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
  if (sort !== "newest") {
    activeChips.push({
      key: "sort",
      label: SORT_LABELS[sort],
      onRemove: () => setSort("newest"),
    });
  }

  const resultLabel = isLoading
    ? "Loading the catalog…"
    : formatResultCount(listings.length, hasMore);

  return (
    <div className="space-y-6">
      <DocumentHead seo={browsePageSeo(siteUrl, appName, debouncedSearch || undefined)} />

      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Marketplace</p>
          <h1 className="font-display mt-2 text-2xl tracking-tight text-campus-ink sm:text-3xl">
            Browse listings
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-campus-ink/60 md:text-[15px]">
            Search active campus listings, narrow by category and availability, and open a
            listing for price, condition, and seller contact.
          </p>
        </div>
        <div className="hidden sm:block">
          <Button
            className="min-h-10 w-fit"
            variant="primary"
            onPress={() => {
              if (!requireAuth({ from: ROUTES.createListing })) {
                return;
              }
              navigate(ROUTES.createListing);
            }}
          >
            <Icon className="size-4" name="plus" />
            Post a listing
          </Button>
        </div>
      </header>

      <div className="space-y-4">
        <div className="panel p-3 sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <ListingSearch
                placeholder="Search by title…"
                value={searchTerm}
                onChange={setSearchTerm}
              />
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <div className="min-w-0 flex-1 sm:w-48 sm:flex-none">
                <ListingSortSelect sort={sort} onSortChange={setSort} />
              </div>
              <Button
                aria-expanded={filtersOpen}
                aria-haspopup="dialog"
                className="min-h-11 shrink-0 whitespace-nowrap lg:hidden"
                variant="secondary"
                onPress={() => setFiltersOpen(true)}
              >
                <Icon className="size-4" name="filter" />
                Filters
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
              </Button>
            </div>
          </div>

          {activeChips.length > 0 ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
              <span className="text-xs font-medium text-campus-ink/45">Active filters</span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface-subtle px-3 text-xs font-medium text-campus-ink transition hover:border-line-strong active:scale-[0.97]"
                  type="button"
                  onClick={chip.onRemove}
                >
                  {chip.label}
                  <Icon className="size-3.5 text-campus-ink/45" name="x" />
                  <span className="sr-only">Remove filter</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[16.5rem_minmax(0,1fr)]">
          <aside
            className="panel hidden p-4 lg:sticky lg:top-24 lg:block"
            id="browse-filters"
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
                <Icon className="size-4 text-campus-ink/50" name="filter" />
                Filters
              </h2>
              {hasCustomFilters ? (
                <button
                  className="rounded-sm text-xs font-semibold text-brand-700 underline-offset-4 hover:underline"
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
          </aside>

          <Modal
            description={resultLabel}
            isOpen={filtersOpen}
            size="md"
            title="Filters"
            onClose={() => setFiltersOpen(false)}
          >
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
            <div className="mt-6 flex items-center gap-2 border-t border-line pt-4">
              {hasCustomFilters ? (
                <Button
                  className="min-h-11 flex-1"
                  variant="secondary"
                  onPress={resetFilters}
                >
                  Clear all
                </Button>
              ) : null}
              <Button
                className="min-h-11 flex-1"
                variant="primary"
                onPress={() => setFiltersOpen(false)}
              >
                Show results
              </Button>
            </div>
          </Modal>

          <section aria-label="Listing results" className="min-w-0 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p aria-live="polite" className="text-sm font-semibold text-campus-ink">
                  {resultLabel}
                </p>
                <p className="mt-0.5 truncate text-xs text-campus-ink/55">
                  {AVAILABILITY_LABELS[availability]}
                  {" · "}
                  {selectedCategory?.name ?? "All categories"}
                  {" · "}
                  {SORT_LABELS[sort]}
                </p>
              </div>
              <div
                aria-label="Result layout"
                className="hidden items-center gap-1 rounded-lg border border-line bg-white p-1 sm:inline-flex"
                role="group"
              >
                <button
                  aria-label="Grid view"
                  aria-pressed={view === "grid"}
                  className={`inline-flex size-8 items-center justify-center rounded-md transition ${
                    view === "grid"
                      ? "bg-campus-ink text-white"
                      : "text-campus-ink/50 hover:bg-surface-subtle hover:text-campus-ink"
                  }`}
                  type="button"
                  onClick={() => setView("grid")}
                >
                  <Icon className="size-4" name="grid" />
                </button>
                <button
                  aria-label="List view"
                  aria-pressed={view === "list"}
                  className={`inline-flex size-8 items-center justify-center rounded-md transition ${
                    view === "list"
                      ? "bg-campus-ink text-white"
                      : "text-campus-ink/50 hover:bg-surface-subtle hover:text-campus-ink"
                  }`}
                  type="button"
                  onClick={() => setView("list")}
                >
                  <Icon className="size-4" name="list" />
                </button>
              </div>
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
              view={view}
            />

            {hasMore ? (
              <div className="flex justify-center pt-2">
                <Button
                  isDisabled={isLoadingMore}
                  variant="secondary"
                  onPress={() => void loadMore()}
                >
                  {isLoadingMore ? "Loading…" : "Load more listings"}
                </Button>
              </div>
            ) : null}

            {!isLoading && !hasMore && listings.length > 0 ? (
              <p className="pt-2 text-center text-xs text-campus-ink/45">
                You have reached the end of the results.
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
