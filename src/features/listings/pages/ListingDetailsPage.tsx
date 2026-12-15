import { Button } from "@heroui/react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { CONDITION_LABELS } from "@/constants/listing.constants";
import { editListingPath, memberPath, ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ListingImageGallery } from "@/features/listings/components/ListingImageGallery";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import { useListing } from "@/features/listings/hooks/useListing";
import { ReportListingForm } from "@/features/reports/components/ReportListingForm";
import {
  DocumentHead,
  listingNotFoundSeo,
  listingPageSeo,
  useSiteSeoConfig,
} from "@/seo";
import { listingToSeoSource } from "@/seo/listingToSeoSource";
import { formatMoney } from "@/utils/currency.utils";
import { formatRelativeDate } from "@/utils/date.utils";

function ListingDetailSkeleton() {
  return (
    <div className="space-y-10" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading listing…</span>
      <div className="skeleton h-5 w-40 rounded-full" />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <div className="skeleton aspect-[4/5] w-full rounded-3xl sm:aspect-[5/4]" />
        <div className="space-y-4">
          <div className="skeleton h-6 w-40 rounded-full" />
          <div className="skeleton h-10 w-4/5 rounded-full" />
          <div className="skeleton h-9 w-32 rounded-full" />
          <div className="skeleton h-5 w-3/5 rounded-full" />
          <div className="skeleton h-24 w-full rounded-2xl" />
          <div className="skeleton h-44 w-full rounded-2xl" />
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
    <div className="space-y-10">
      <DocumentHead seo={listingPageSeo(siteUrl, appName, listingToSeoSource(listing))} />
      <nav aria-label="Breadcrumb" className="text-sm text-campus-ink/70">
        <Link className="rounded-sm hover:text-campus-ink" to={ROUTES.browse}>
          Browse
        </Link>
        <span aria-hidden className="px-2">
          /
        </span>
        <span className="text-campus-ink">{listing.categoryName}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <ListingImageGallery images={listing.images} title={listing.title} />

        <div className="space-y-5 lg:sticky lg:top-28">
          <div className="flex flex-wrap items-center gap-2">
            <ListingStatusBadge status={listing.status} />
            <span className="text-sm text-campus-ink/70">
              {CONDITION_LABELS[listing.condition]}
            </span>
          </div>
          <h1 className="font-display text-3xl tracking-tight text-campus-ink md:text-4xl">
            {listing.title}
          </h1>
          <p className="font-display text-3xl text-campus-copper">
            {formatMoney(listing.price, listing.currencyCode)}
          </p>
          <p className="text-sm text-campus-ink/70">
            Posted {formatRelativeDate(listing.createdAt)} by{" "}
            <Link
              className="font-semibold text-campus-ink underline-offset-4 hover:underline"
              to={memberPath(listing.ownerUid)}
            >
              {listing.ownerDisplayName}
            </Link>
          </p>

          <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-5 text-sm ring-1 ring-campus-ink/5">
            <div>
              <dt className="meta-label">Category</dt>
              <dd className="mt-1 font-semibold text-campus-ink">
                {listing.categoryName}
              </dd>
            </div>
            <div>
              <dt className="meta-label">Location</dt>
              <dd className="mt-1 font-semibold text-campus-ink">
                {listing.locationLabel}
              </dd>
            </div>
          </dl>

          <section className="rounded-2xl bg-white p-5 ring-1 ring-campus-ink/5">
            <h2 className="meta-label">{contactLabel}</h2>
            <p className="mt-2 break-all text-lg font-semibold text-campus-ink">
              {listing.contactValue}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-campus-ink/70">
              This is the contact method the seller chose to publish. Meet in a
              public campus place.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {contactHref ? (
                <a
                  className="inline-flex min-h-11 items-center rounded-full bg-campus-ink px-5 text-sm font-semibold text-campus-paper transition hover:bg-campus-ink/90"
                  href={contactHref}
                >
                  {contactActionLabel}
                </a>
              ) : null}
              {isOwner ? (
                <Button
                  variant="secondary"
                  onPress={() => navigate(editListingPath(listing.id))}
                >
                  Edit listing
                </Button>
              ) : null}
            </div>
          </section>
        </div>
      </div>

      <section className="max-w-3xl">
        <h2 className="font-display text-2xl tracking-tight text-campus-ink md:text-3xl">
          Description
        </h2>
        <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed text-campus-ink/80">
          {listing.description}
        </p>
      </section>

      {!isOwner ? (
        <section className="max-w-3xl rounded-2xl bg-white p-5 ring-1 ring-campus-ink/5 md:p-7">
          <h2 className="font-display text-2xl text-campus-ink">
            Report this listing
          </h2>
          <p className="mt-1 text-sm text-campus-ink/70">
            Flag suspicious or prohibited content for moderator review.
          </p>

          {!isAuthenticated ? (
            <p className="mt-4 text-sm">
              <Link
                className="font-semibold text-campus-leaf hover:underline"
                to={ROUTES.signIn}
              >
                Sign in
              </Link>{" "}
              to submit a report.
            </p>
          ) : (
            <ReportListingForm
              listingId={listing.id}
              reporterUid={user?.uid ?? ""}
              onRequireSignIn={() =>
                navigate(ROUTES.signIn, {
                  state: { from: window.location.pathname },
                })
              }
            />
          )}
        </section>
      ) : null}
    </div>
  );
}
