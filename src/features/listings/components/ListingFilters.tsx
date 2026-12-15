import { Label, ListBox, Select } from "@heroui/react";
import { Icon } from "@/components/ui/Icon";
import { LISTING_SORT_OPTIONS, SORT_LABELS } from "@/constants/listing.constants";
import type {
  ListingAvailabilityFilter,
  ListingSortOption,
} from "@/features/listings/types/listing.types";
import type { ListingFiltersProps } from "@/features/listings/types/listing.interfaces";

const AVAILABILITY_OPTIONS: readonly { id: ListingAvailabilityFilter; label: string }[] = [
  { id: "active", label: "Available" },
  { id: "sold", label: "Sold" },
  { id: "unavailable", label: "Unavailable" },
  { id: "all", label: "All public" },
];

function FilterOption({
  label,
  isSelected,
  onSelect,
}: {
  readonly label: string;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      aria-pressed={isSelected}
      className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 text-left text-sm transition active:scale-[0.99] ${
        isSelected
          ? "border-brand-200 bg-brand-50 font-semibold text-brand-700"
          : "border-transparent text-campus-ink/70 hover:bg-surface-subtle hover:text-campus-ink"
      }`}
      type="button"
      onClick={onSelect}
    >
      <span className="truncate">{label}</span>
      {isSelected ? <Icon className="size-4 shrink-0" name="check" /> : null}
    </button>
  );
}

export function ListingFilters({
  categoryId,
  availability,
  sort,
  categories,
  isCategoriesLoading = false,
  layout = "grid",
  showSort = true,
  onCategoryChange,
  onAvailabilityChange,
  onSortChange,
}: ListingFiltersProps) {
  const layoutClass = layout === "stack" ? "grid gap-5" : "grid gap-4 md:grid-cols-3";

  return (
    <div className={layoutClass}>
      <div className="space-y-2">
        <p className="meta-label">Category</p>
        <div className="grid gap-0.5" role="group" aria-label="Filter by category">
          <FilterOption
            isSelected={categoryId === ""}
            label="All categories"
            onSelect={() => onCategoryChange("")}
          />
          {isCategoriesLoading ? (
            <>
              <div className="skeleton h-10 w-full rounded-lg" />
              <div className="skeleton h-10 w-4/5 rounded-lg" />
            </>
          ) : (
            categories.map((category) => (
              <FilterOption
                key={category.id}
                isSelected={categoryId === category.id}
                label={category.name}
                onSelect={() => onCategoryChange(category.id)}
              />
            ))
          )}
        </div>
      </div>

      <div className="space-y-2">
        <p className="meta-label">Availability</p>
        <div className="grid gap-0.5" role="group" aria-label="Filter by availability">
          {AVAILABILITY_OPTIONS.map((option) => (
            <FilterOption
              key={option.id}
              isSelected={availability === option.id}
              label={option.label}
              onSelect={() => onAvailabilityChange(option.id)}
            />
          ))}
        </div>
      </div>

      {showSort ? (
        <Select
          fullWidth
          selectedKey={sort}
          onSelectionChange={(key) => onSortChange(String(key) as ListingSortOption)}
        >
          <Label>Sort</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {LISTING_SORT_OPTIONS.map((option) => (
                <ListBox.Item key={option} id={option} textValue={SORT_LABELS[option]}>
                  {SORT_LABELS[option]}
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      ) : null}
    </div>
  );
}

type ListingSortSelectProps = {
  readonly sort: ListingSortOption;
  readonly onSortChange: (sort: ListingSortOption) => void;
};

export function ListingSortSelect({ sort, onSortChange }: ListingSortSelectProps) {
  return (
    <Select
      fullWidth
      selectedKey={sort}
      onSelectionChange={(key) => onSortChange(String(key) as ListingSortOption)}
    >
      <Label className="sr-only">Sort listings</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {LISTING_SORT_OPTIONS.map((option) => (
            <ListBox.Item key={option} id={option} textValue={SORT_LABELS[option]}>
              {SORT_LABELS[option]}
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
