import { Button, Label, ListBox, Select } from "@heroui/react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormError } from "@/components/feedback/FormError";
import { SuccessMessage } from "@/components/feedback/SuccessMessage";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import {
  OWNER_EDITABLE_STATUSES,
  STATUS_LABELS,
} from "@/constants/listing.constants";
import {
  editListingPath,
  listingDetailsPath,
  memberPath,
  ROUTES,
} from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { DeleteListingDialog } from "@/features/listings/components/DeleteListingDialog";
import { ListingSearch } from "@/features/listings/components/ListingSearch";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import { useMyListings } from "@/features/listings/hooks/useMyListings";
import { listingService } from "@/features/listings/services/listingService";
import type { Listing } from "@/features/listings/types/listing.interfaces";
import type { ListingStatus } from "@/features/listings/types/listing.types";
import { DocumentHead, myListingsPageSeo, useSiteSeoConfig } from "@/seo";
import { formatMoney } from "@/utils/currency.utils";
import { formatRelativeDate } from "@/utils/date.utils";
import { getErrorMessage } from "@/utils/error.utils";

type StatusTab = "all" | "active" | "sold" | "unavailable";

const STATUS_TABS: readonly { id: StatusTab; label: string }[] = [
  { id: "all", label: "All listings" },
  { id: "active", label: "Active" },
  { id: "sold", label: "Sold" },
  { id: "unavailable", label: "Unavailable" },
];

export function MyListingsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { listings, isLoading, error, reload } = useMyListings();
  const { appName, siteUrl } = useSiteSeoConfig();
  const [deleteTarget, setDeleteTarget] = useState<Listing | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [statusTab, setStatusTab] = useState<StatusTab>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const activeCount = listings.filter((listing) => listing.status === "active").length;
  const soldCount = listings.filter((listing) => listing.status === "sold").length;
  const unavailableCount = listings.filter((listing) => listing.status === "unavailable").length;

  const counts: Record<StatusTab, number> = {
    all: listings.length,
    active: activeCount,
    sold: soldCount,
    unavailable: unavailableCount,
  };

  const filteredListings = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesStatus = statusTab === "all" || listing.status === statusTab;
      const matchesSearch =
        !query ||
        listing.title.toLowerCase().includes(query) ||
        listing.locationLabel.toLowerCase().includes(query) ||
        listing.categoryName.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [listings, searchTerm, statusTab]);

  const hasRowFilters = statusTab !== "all" || searchTerm.trim().length > 0;

  const handleStatusChange = async (listing: Listing, status: ListingStatus) => {
    setActionError(null);
    setStatusMessage(null);
    setUpdatingId(listing.id);
    try {
      await listingService.updateListingStatus(listing.id, status);
      await reload();
      setStatusMessage(
        `"${listing.title}" is now marked as ${STATUS_LABELS[status].toLowerCase()}.`,
      );
    } catch (cause) {
      setActionError(getErrorMessage(cause, "Could not update status."));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-7">
      <DocumentHead seo={myListingsPageSeo(siteUrl, appName)} />
      <PageHeader
        actions={
          <>
            {user ? (
              <Button variant="secondary" onPress={() => navigate(memberPath(user.uid))}>
                <Icon className="size-4" name="eye" />
                Public page
              </Button>
            ) : null}
            <Button variant="primary" onPress={() => navigate(ROUTES.createListing)}>
              <Icon className="size-4" name="plus" />
              New listing
            </Button>
          </>
        }
        breadcrumbs={[{ label: "Dashboard", to: ROUTES.dashboard }, { label: "My listings" }]}
        description="Update availability, edit details, or remove posts you no longer need."
        eyebrow="Seller workspace"
        title="My listings"
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          hint="Everything you have posted"
          icon="clipboardList"
          label="Total"
          tone="neutral"
          value={isLoading ? "—" : listings.length}
        />
        <StatCard
          hint="Visible on the public board"
          icon="check"
          label="Active"
          tone="success"
          value={isLoading ? "—" : activeCount}
        />
        <StatCard
          hint="Marked sold by you"
          icon="tag"
          label="Sold"
          tone="warning"
          value={isLoading ? "—" : soldCount}
        />
        <StatCard
          hint="Temporarily withdrawn"
          icon="clock"
          label="Unavailable"
          tone="neutral"
          value={isLoading ? "—" : unavailableCount}
        />
      </div>

      {statusMessage ? (
        <SuccessMessage message={statusMessage} title="Listing updated" />
      ) : null}
      {actionError ? <FormError message={actionError} /> : null}
      {error ? <ErrorState message={error} onRetry={() => void reload()} /> : null}

      {isLoading ? <LoadingState message="Loading your listings…" /> : null}

      {!isLoading && listings.length > 0 ? (
        <div className="space-y-4">
          <div className="panel flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
            <div
              aria-label="Filter by status"
              className="flex flex-wrap gap-1 rounded-lg bg-surface-subtle p-1"
              role="tablist"
            >
              {STATUS_TABS.map((tab) => {
                const isActive = statusTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    aria-selected={isActive}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition ${
                      isActive
                        ? "bg-white text-campus-ink shadow-sm"
                        : "text-campus-ink/55 hover:text-campus-ink"
                    }`}
                    role="tab"
                    type="button"
                    onClick={() => setStatusTab(tab.id)}
                  >
                    {tab.label}
                    <span
                      className={`rounded-full px-1.5 text-[11px] tabular-nums ${
                        isActive ? "bg-surface-subtle text-campus-ink/65" : "text-campus-ink/40"
                      }`}
                    >
                      {counts[tab.id]}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="w-full sm:w-64">
              <ListingSearch
                onChange={setSearchTerm}
                placeholder="Search your listings…"
                value={searchTerm}
              />
            </div>
          </div>

          {filteredListings.length === 0 ? (
            <EmptyState
              action={
                hasRowFilters ? (
                  <Button
                    variant="secondary"
                    onPress={() => {
                      setStatusTab("all");
                      setSearchTerm("");
                    }}
                  >
                    Clear filters
                  </Button>
                ) : undefined
              }
              description="No listings match the current status or search."
              icon="search"
              title="No listings found"
            />
          ) : (
            <ul className="space-y-3">
              {filteredListings.map((listing) => {
                const cover = listing.images[0];
                return (
                  <li
                    key={listing.id}
                    className="panel flex flex-col gap-4 p-4 lg:flex-row lg:items-center"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <Link
                        className="size-20 shrink-0 overflow-hidden rounded-lg bg-campus-mist sm:size-24"
                        to={listingDetailsPath(listing.id)}
                      >
                        {cover ? (
                          <img
                            alt=""
                            className="size-full object-cover"
                            decoding="async"
                            height={96}
                            loading="lazy"
                            src={cover.url}
                            width={96}
                          />
                        ) : (
                          <span className="flex size-full items-center justify-center text-campus-ink/35">
                            <Icon className="size-6" name="image" />
                          </span>
                        )}
                      </Link>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            className="text-base font-semibold text-campus-ink transition hover:text-brand-700"
                            to={listingDetailsPath(listing.id)}
                          >
                            {listing.title}
                          </Link>
                          <ListingStatusBadge status={listing.status} />
                        </div>
                        <p className="text-sm font-semibold tabular-nums text-campus-ink sm:hidden">
                          {formatMoney(listing.price, listing.currencyCode)}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-campus-ink/55 sm:text-sm">
                          <span className="hidden font-semibold tabular-nums text-campus-ink sm:inline">
                            {formatMoney(listing.price, listing.currencyCode)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Icon className="size-3.5" name="folder" />
                            {listing.categoryName}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Icon className="size-3.5" name="mapPin" />
                            {listing.locationLabel}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Icon className="size-3.5" name="clock" />
                            {formatRelativeDate(listing.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap lg:shrink-0 lg:justify-end">
                      <div className="col-span-2 w-full sm:w-40">
                        <Select
                          fullWidth
                          isDisabled={updatingId === listing.id}
                          selectedKey={listing.status}
                          onSelectionChange={(key) => {
                            const next = String(key) as ListingStatus;
                            if (
                              next !== listing.status &&
                              OWNER_EDITABLE_STATUSES.includes(next)
                            ) {
                              void handleStatusChange(listing, next);
                            }
                          }}
                        >
                          <Label className="sr-only">Status for {listing.title}</Label>
                          <Select.Trigger>
                            <Select.Value />
                            <Select.Indicator />
                          </Select.Trigger>
                          <Select.Popover>
                            <ListBox>
                              {OWNER_EDITABLE_STATUSES.map((status) => (
                                <ListBox.Item
                                  key={status}
                                  id={status}
                                  textValue={STATUS_LABELS[status]}
                                >
                                  {STATUS_LABELS[status]}
                                </ListBox.Item>
                              ))}
                            </ListBox>
                          </Select.Popover>
                        </Select>
                      </div>

                      <Button
                        className="min-h-11 w-full sm:min-h-10 sm:w-auto"
                        variant="secondary"
                        onPress={() => navigate(editListingPath(listing.id))}
                      >
                        <Icon className="size-4" name="pencil" />
                        Edit
                      </Button>
                      <Button
                        className="min-h-11 w-full sm:min-h-10 sm:w-auto"
                        variant="danger"
                        onPress={() => setDeleteTarget(listing)}
                      >
                        <Icon className="size-4" name="trash" />
                        Delete
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}

      {!isLoading && listings.length === 0 ? (
        <EmptyState
          action={
            <Button variant="primary" onPress={() => navigate(ROUTES.createListing)}>
              <Icon className="size-4" name="plus" />
              Post your first listing
            </Button>
          }
          description="When you publish items, they will show up here with their status and price."
          icon="tag"
          title="You have no listings yet"
        />
      ) : null}

      {deleteTarget ? (
        <DeleteListingDialog
          isOpen
          listing={deleteTarget}
          onDeleted={() => {
            const title = deleteTarget.title;
            setDeleteTarget(null);
            setStatusMessage(`"${title}" was deleted.`);
            void reload();
          }}
          onOpenChange={(open) => {
            if (!open) {
              setDeleteTarget(null);
            }
          }}
        />
      ) : null}
    </div>
  );
}
