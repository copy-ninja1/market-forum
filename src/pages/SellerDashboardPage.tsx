import { Button } from "@heroui/react";
import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import {
  editListingPath,
  listingDetailsPath,
  ROUTES,
} from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import { useMyListings } from "@/features/listings/hooks/useMyListings";
import { DocumentHead, dashboardPageSeo, useSiteSeoConfig } from "@/seo";
import { formatMoney } from "@/utils/currency.utils";
import { formatRelativeDate } from "@/utils/date.utils";

const QUICK_ACTIONS: readonly {
  title: string;
  description: string;
  to: string;
  icon: IconName;
  tone: string;
}[] = [
  {
    title: "Post a listing",
    description: "Publish an item in a few guided steps.",
    to: ROUTES.createListing,
    icon: "plus",
    tone: "bg-brand-50 text-brand-700 ring-brand-100",
  },
  {
    title: "Browse the board",
    description: "See what is moving across campus.",
    to: ROUTES.browse,
    icon: "search",
    tone: "bg-sky-50 text-sky-700 ring-sky-100",
  },
  {
    title: "Manage listings",
    description: "Edit prices, photos, and availability.",
    to: ROUTES.myListings,
    icon: "tag",
    tone: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  },
  {
    title: "Edit profile",
    description: "Keep your public seller details current.",
    to: ROUTES.profile,
    icon: "user",
    tone: "bg-amber-50 text-amber-700 ring-amber-100",
  },
  {
    title: "Trust & safety",
    description: "Meetup tips and reporting guidance.",
    to: ROUTES.safety,
    icon: "shieldCheck",
    tone: "bg-violet-50 text-violet-700 ring-violet-100",
  },
];

export function SellerDashboardPage() {
  const navigate = useNavigate();
  const { user, profile, isAdmin } = useAuth();
  const { listings, isLoading, error, reload } = useMyListings();
  const { appName, siteUrl } = useSiteSeoConfig();

  const recentListings = useMemo(
    () =>
      [...listings]
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 4),
    [listings],
  );

  const activeCount = listings.filter((listing) => listing.status === "active").length;
  const soldCount = listings.filter((listing) => listing.status === "sold").length;

  const firstName = (profile?.displayName ?? user?.displayName ?? "there").split(" ")[0];
  const displayName = profile?.displayName ?? user?.displayName ?? "Student";

  const readiness = [
    {
      label: "Campus email verified",
      hint: "Confirms you are a current campus member.",
      done: Boolean(user?.emailVerified),
      actionLabel: "Check profile",
      to: ROUTES.profile,
    },
    {
      label: "Public display name set",
      hint: "Buyers see this name on your listings.",
      done: Boolean(profile?.displayName),
      actionLabel: "Add name",
      to: ROUTES.profile,
    },
    {
      label: "Institution listed",
      hint: "Helps buyers know where pickup happens.",
      done: Boolean(profile?.institution),
      actionLabel: "Add institution",
      to: ROUTES.profile,
    },
    {
      label: "Preferred contact saved",
      hint: "Pre-fills the contact field on new listings.",
      done: Boolean(profile?.preferredContactValue),
      actionLabel: "Save contact",
      to: ROUTES.profile,
    },
  ];
  const completedSteps = readiness.filter((step) => step.done).length;
  const completionPct = Math.round((completedSteps / readiness.length) * 100);

  const quickActions = isAdmin
    ? [
        ...QUICK_ACTIONS,
        {
          title: "Admin console",
          description: "Review reports and manage categories.",
          to: ROUTES.adminOverview,
          icon: "layoutDashboard" as IconName,
          tone: "bg-surface-subtle text-campus-ink ring-line",
        },
      ]
    : QUICK_ACTIONS;

  return (
    <div className="space-y-7">
      <DocumentHead seo={dashboardPageSeo(siteUrl, appName)} />
      <PageHeader
        actions={
          <>
            <Button variant="secondary" onPress={() => navigate(ROUTES.browse)}>
              <Icon className="size-4" name="search" />
              Browse board
            </Button>
            <Button variant="primary" onPress={() => navigate(ROUTES.createListing)}>
              <Icon className="size-4" name="plus" />
              Post a listing
            </Button>
          </>
        }
        breadcrumbs={[{ label: "Dashboard" }]}
        description="Track your listings, finish setting up your seller profile, and jump back into the board."
        eyebrow="Seller workspace"
        title={`Welcome back, ${firstName}`}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          hint="Across your seller account"
          icon="clipboardList"
          label="Total listings"
          tone="brand"
          value={isLoading ? "—" : listings.length}
        />
        <StatCard
          hint="Visible to buyers now"
          icon="check"
          label="Active"
          tone="success"
          value={isLoading ? "—" : activeCount}
        />
        <StatCard
          hint="Completed exchanges marked sold"
          icon="tag"
          label="Sold"
          tone="warning"
          value={isLoading ? "—" : soldCount}
        />
        <StatCard
          hint={completedSteps === readiness.length ? "All set" : `${readiness.length - completedSteps} item(s) left`}
          icon="shieldCheck"
          label="Profile readiness"
          tone={completedSteps === readiness.length ? "success" : "neutral"}
          value={`${completionPct}%`}
        />
      </div>

      {error ? <ErrorState message={error} onRetry={() => void reload()} /> : null}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-campus-ink">Quick actions</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {quickActions.map((action) => (
                <Link
                  key={action.to}
                  className="panel group flex items-start gap-3.5 p-4 transition hover:border-brand-200 hover:shadow-md"
                  to={action.to}
                >
                  <span
                    aria-hidden
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg ring-1 ${action.tone}`}
                  >
                    <Icon className="size-5" name={action.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-campus-ink">
                      {action.title}
                      <Icon
                        className="size-3.5 text-campus-ink/30 transition group-hover:translate-x-0.5 group-hover:text-brand-600"
                        name="arrowRight"
                      />
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-campus-ink/60">
                      {action.description}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="panel overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-campus-ink">Recent listings</h2>
                <p className="mt-0.5 text-xs text-campus-ink/55">
                  Your latest posts and their current status.
                </p>
              </div>
              <Link
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
                to={ROUTES.myListings}
              >
                View all
                <Icon className="size-3.5" name="arrowRight" />
              </Link>
            </div>

            {isLoading ? (
              <LoadingState message="Loading your listings…" />
            ) : recentListings.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  action={
                    <Button variant="primary" onPress={() => navigate(ROUTES.createListing)}>
                      <Icon className="size-4" name="plus" />
                      Post a listing
                    </Button>
                  }
                  description="Your published items will appear here so you can track status at a glance."
                  icon="tag"
                  title="No listings yet"
                />
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {recentListings.map((listing) => {
                  const cover = listing.images[0];
                  return (
                    <li
                      key={listing.id}
                      className="flex flex-col gap-3 px-4 py-3.5 transition hover:bg-surface-subtle/60 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-4">
                      <Link
                        className="size-14 shrink-0 overflow-hidden rounded-lg bg-campus-mist sm:size-12"
                        to={listingDetailsPath(listing.id)}
                      >
                        {cover ? (
                          <img
                            alt=""
                            className="size-full object-cover"
                            decoding="async"
                            height={48}
                            loading="lazy"
                            src={cover.url}
                            width={48}
                          />
                        ) : (
                          <span className="flex size-full items-center justify-center text-campus-ink/35">
                            <Icon className="size-4" name="image" />
                          </span>
                        )}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          className="block truncate text-sm font-semibold text-campus-ink hover:text-brand-700"
                          to={listingDetailsPath(listing.id)}
                        >
                          {listing.title}
                        </Link>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-campus-ink/55">
                          <span className="font-semibold tabular-nums text-campus-ink/75">
                            {formatMoney(listing.price, listing.currencyCode)}
                          </span>
                          <span aria-hidden>·</span>
                          <span>{listing.categoryName}</span>
                          <span aria-hidden>·</span>
                          <span>{formatRelativeDate(listing.createdAt)}</span>
                        </p>
                      </div>
                      </div>
                      <div className="flex items-center justify-between gap-2 sm:shrink-0">
                        <ListingStatusBadge status={listing.status} />
                        <Button
                          className="min-h-10 sm:min-h-9"
                          size="sm"
                          variant="secondary"
                          onPress={() => navigate(editListingPath(listing.id))}
                        >
                          <Icon className="size-3.5" name="pencil" />
                          Edit
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="panel p-5">
            <div className="flex items-center gap-3">
              <Avatar name={displayName} size="md" src={profile?.avatarUrl ?? null} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-campus-ink">{displayName}</p>
                <p className="truncate text-xs text-campus-ink/55">
                  {profile?.institution || "Campus member"}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-campus-ink/70">Profile readiness</span>
                <span className="font-semibold tabular-nums text-campus-ink">
                  {completedSteps}/{readiness.length}
                </span>
              </div>
              <div
                aria-label="Profile readiness"
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={completionPct}
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle ring-1 ring-line"
                role="progressbar"
              >
                <div
                  className={`h-full rounded-full transition-all ${
                    completionPct === 100 ? "bg-emerald-500" : "bg-campus-leaf"
                  }`}
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              {readiness.map((step) => (
                <li key={step.label} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full ring-1 ${
                      step.done
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
                        : "bg-surface-subtle text-campus-ink/35 ring-line"
                    }`}
                  >
                    <Icon className="size-3" name={step.done ? "check" : "clock"} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-campus-ink">{step.label}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-campus-ink/55">
                      {step.hint}
                    </p>
                  </div>
                  {!step.done ? (
                    <Link
                      className="shrink-0 text-[11px] font-semibold text-brand-700 hover:text-brand-800"
                      to={step.to}
                    >
                      {step.actionLabel}
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="info" />
              Selling tip
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-campus-ink/65">
              Listings with clear daylight photos and an honest condition grade sell faster. Mark
              items sold as soon as they leave your hands.
            </p>
            <Button
              className="mt-3 min-h-9"
              size="sm"
              variant="secondary"
              onPress={() => navigate(ROUTES.myListings)}
            >
              Manage my listings
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}
