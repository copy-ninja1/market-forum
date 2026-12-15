import { Button } from "@heroui/react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { usePageHeaderTitle } from "@/components/layout/pageHeaderContext";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { CONDITION_LABELS } from "@/constants/listing.constants";
import { editListingPath, memberPath, ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ListingImageGallery } from "@/features/listings/components/ListingImageGallery";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import { useListing } from "@/features/listings/hooks/useListing";
import { ReportListingForm } from "@/features/reports/components/ReportListingForm";
import { DocumentHead, listingNotFoundSeo, listingPageSeo, useSiteSeoConfig } from "@/seo";
import { listingToSeoSource } from "@/seo/listingToSeoSource";
import { formatMoney } from "@/utils/currency.utils";
import { formatRelativeDate } from "@/utils/date.utils";

function ListingDetailSkeleton() {
  return (
    <div className="space-y-8" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading listing…</span>
      <div className="skeleton h-4 w-64 rounded-md" />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-4">
          <div className="skeleton aspect-[4/3] w-full rounded-xl" />
          <div className="panel space-y-3 p-5">
            <div className="skeleton h-5 w-36 rounded-md" />
            <div className="skeleton h-4 w-full rounded-md" />
            <div className="skeleton h-4 w-4/5 rounded-md" />
          </div>
        </div>
        <div className="panel space-y-4 p-5">
          <div className="skeleton h-5 w-28 rounded-full" />
          <div className="skeleton h-8 w-4/5 rounded-md" />
          <div className="skeleton h-8 w-32 rounded-md" />
          <div className="skeleton h-20 w-full rounded-lg" />
          <div className="skeleton h-32 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ListingDetailsPage() {
  const { listingId } = useParams<{ listingId: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { appName, siteUrl } = useSiteSeoConfig();
  const { listing, isLoading, error, notFound, reload } = useListing(listingId);
  const [reportOpen, setReportOpen] = useState(false);
  usePageHeaderTitle(listing?.title);

  if (isLoading) {
    return <ListingDetailSkeleton />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void reload()} />;
  }

  if (notFound || !listing) {
    return (
      <>
        <DocumentHead seo={listingNotFoundSeo(siteUrl, appName)} />
        <EmptyState
          action={
            <Button variant="primary" onPress={() => navigate(ROUTES.browse)}>
              Back to browse
            </Button>
          }
          description="This listing may have been removed or the link is incorrect."
          icon="search"
          title="Listing not found"
        />
      </>
    );
  }

  const isOwner = user?.uid === listing.ownerUid;
  const contactLabel =
    listing.contactType === "email"
      ? "Email"
      : listing.contactType === "phone"
        ? "Phone"
        : "Contact";
  const contactHref =
    listing.contactType === "email"
      ? `mailto:${listing.contactValue}`
      : listing.contactType === "phone"
        ? `tel:${listing.contactValue}`
        : undefined;
  const contactActionLabel =
    listing.contactType === "email"
      ? "Email seller"
      : listing.contactType === "phone"
        ? "Call seller"
        : "Contact seller";

  return (
    <div className="space-y-6">
      <DocumentHead seo={listingPageSeo(siteUrl, appName, listingToSeoSource(listing))} />

      <Breadcrumbs
        items={[
          { label: "Home", to: ROUTES.home },
          { label: "Browse", to: ROUTES.browse },
          { label: listing.categoryName },
          { label: listing.title },
        ]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <ListingImageGallery images={listing.images} title={listing.title} />
        </div>

        <aside
          className={`min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:self-start ${
            isOwner ? "lg:row-span-2" : "lg:row-span-3"
          }`}
        >
          <div className="panel overflow-hidden">
            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <ListingStatusBadge status={listing.status} />
                <Badge>{CONDITION_LABELS[listing.condition]}</Badge>
              </div>

              <div>
                <h1 className="font-display text-2xl leading-snug tracking-tight text-campus-ink sm:text-[1.75rem]">
                  {listing.title}
                </h1>
                <p className="mt-2 text-2xl font-semibold tabular-nums text-campus-ink sm:text-3xl">
                  {formatMoney(listing.price, listing.currencyCode)}
                </p>
              </div>

              <div className="flex items-center gap-2.5 rounded-lg bg-surface-subtle p-2.5 text-sm">
                <Avatar name={listing.ownerDisplayName} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-campus-ink">
                    {listing.ownerDisplayName}
                  </p>
                  <p className="text-xs text-campus-ink/55">
                    Posted {formatRelativeDate(listing.createdAt)}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="meta-label">Category</dt>
                  <dd className="mt-1 font-medium text-campus-ink">{listing.categoryName}</dd>
                </div>
                <div>
                  <dt className="meta-label">Location</dt>
                  <dd className="mt-1 font-medium text-campus-ink">{listing.locationLabel}</dd>
                </div>
                <div>
                  <dt className="meta-label">Condition</dt>
                  <dd className="mt-1 font-medium text-campus-ink">
                    {CONDITION_LABELS[listing.condition]}
                  </dd>
                </div>
                <div>
                  <dt className="meta-label">Posted</dt>
                  <dd className="mt-1 font-medium text-campus-ink">
                    {formatRelativeDate(listing.createdAt)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border-t border-line p-5 sm:p-6">
              <p className="meta-label">Contact seller</p>
              <p className="mt-2 break-all text-base font-semibold text-campus-ink">
                {listing.contactValue}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-campus-ink/55">
                <Icon className="size-3.5" name={listing.contactType === "phone" ? "phone" : "mail"} />
                {contactLabel} · public on this listing
              </p>

              <div className="mt-4 flex flex-col gap-2">
                {contactHref ? (
                  <a
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-campus-leaf px-5 text-sm font-semibold text-white transition hover:bg-campus-leaf-deep"
                    href={contactHref}
                  >
                    <Icon
                      className="size-4"
                      name={listing.contactType === "phone" ? "phone" : "mail"}
                    />
                    {contactActionLabel}
                  </a>
                ) : null}
                {isOwner ? (
                  <>
                    <Button
                      className="min-h-11"
                      variant="primary"
                      onPress={() => navigate(editListingPath(listing.id))}
                    >
                      <Icon className="size-4" name="pencil" />
                      Edit listing
                    </Button>
                    <Button
                      className="min-h-11"
                      variant="secondary"
                      onPress={() => navigate(ROUTES.myListings)}
                    >
                      <Icon className="size-4" name="tag" />
                      Manage listings
                    </Button>
                  </>
                ) : (
                  <Link
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-campus-ink transition hover:bg-surface-subtle"
                    to={memberPath(listing.ownerUid)}
                  >
                    <Icon className="size-4" name="user" />
                    View seller profile
                  </Link>
                )}
              </div>

              <p className="mt-4 flex gap-2 rounded-lg border border-line bg-surface-subtle p-3 text-xs leading-relaxed text-campus-ink/60">
                <Icon className="mt-0.5 size-4 shrink-0 text-brand-600" name="shieldCheck" />
                <span>
                  Meet in a public campus place. This marketplace does not handle payment,
                  escrow, or delivery.{" "}
                  <Link className="font-medium text-brand-700 underline-offset-2 hover:underline" to={ROUTES.safety}>
                    Read safety tips
                  </Link>
                </span>
              </p>
            </div>
          </div>
        </aside>

        <section className="panel min-w-0 p-5 sm:p-6 lg:col-start-1 lg:row-start-2">
          <h2 className="font-display text-lg text-campus-ink">Description</h2>
          <p className="mt-3 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-campus-ink/70">
            {listing.description}
          </p>
        </section>

        {!isOwner ? (
          <section className="panel flex min-w-0 flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:col-start-1 lg:row-start-3">
            <div className="flex gap-3.5">
              <span
                aria-hidden
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-100"
              >
                <Icon className="size-5" name="flag" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-campus-ink">
                  Something wrong with this listing?
                </h2>
                <p className="mt-1 max-w-lg text-sm leading-relaxed text-campus-ink/60">
                  Flag misleading or prohibited content for moderator review. Reports are
                  private.
                </p>
              </div>
            </div>
            {isAuthenticated ? (
              <Button
                className="min-h-11 shrink-0"
                variant="secondary"
                onPress={() => setReportOpen(true)}
              >
                Report listing
              </Button>
            ) : (
              <Link
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white px-4 text-sm font-semibold text-campus-ink transition hover:bg-surface-subtle"
                to={ROUTES.signIn}
                state={{ from: window.location.pathname }}
              >
                Sign in to report
              </Link>
            )}
          </section>
        ) : null}
      </div>

      {!isOwner && isAuthenticated ? (
        <Modal
          description="Reports are private and reviewed by moderators."
          isOpen={reportOpen}
          title="Report this listing"
          onClose={() => setReportOpen(false)}
        >
          <ReportListingForm
            listingId={listing.id}
            reporterUid={user?.uid ?? ""}
            onRequireSignIn={() =>
              navigate(ROUTES.signIn, {
                state: { from: window.location.pathname },
              })
            }
          />
        </Modal>
      ) : null}
    </div>
  );
}
