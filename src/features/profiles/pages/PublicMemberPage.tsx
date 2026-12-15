import { Button } from "@heroui/react";
import { useNavigate, useParams } from "react-router-dom";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { usePageHeaderTitle } from "@/components/layout/pageHeaderContext";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ListingGrid } from "@/features/listings/components/ListingGrid";
import { useMemberListings } from "@/features/listings/hooks/useMemberListings";
import { accountStandingLabel } from "@/features/profiles/lib/publicProfile";
import { usePublicProfile } from "@/features/profiles/hooks/usePublicProfile";
import {
  DocumentHead,
  memberNotFoundSeo,
  memberPageSeo,
  useSiteSeoConfig,
} from "@/seo";
import { formatMonthYear } from "@/utils/date.utils";

const STANDING_TONE: Record<string, BadgeTone> = {
  active: "success",
  restricted: "warning",
  disabled: "danger",
};

export function PublicMemberPage() {
  const navigate = useNavigate();
  const { uid: rawUid } = useParams<{ uid: string }>();
  const uid = rawUid ? decodeURIComponent(rawUid) : undefined;
  const { user } = useAuth();
  const { appName, siteUrl } = useSiteSeoConfig();
  const { profile, isLoading, notFound, error, reload } = usePublicProfile(uid);
  const {
    listings,
    isLoading: isListingsLoading,
    error: listingsError,
    reload: reloadListings,
  } = useMemberListings(uid);
  usePageHeaderTitle(profile?.displayName);

  const seo = !uid
    ? memberNotFoundSeo(siteUrl, appName)
    : profile
      ? memberPageSeo(siteUrl, appName, {
          uid: profile.uid,
          displayName: profile.displayName,
          institution: profile.institution,
        })
      : notFound
        ? memberNotFoundSeo(siteUrl, appName)
        : memberPageSeo(siteUrl, appName, {
            uid,
            displayName: "Member",
            institution: "",
          });

  if (isLoading) {
    return (
      <>
        <DocumentHead seo={seo} />
        <LoadingState message="Loading member…" />
      </>
    );
  }

  if (error) {
    return (
      <>
        <DocumentHead seo={seo} />
        <ErrorState message={error} onRetry={() => void reload()} />
      </>
    );
  }

  if (notFound || !profile) {
    return (
      <>
        <DocumentHead seo={memberNotFoundSeo(siteUrl, appName)} />
        <EmptyState
          action={
            <Button variant="primary" onPress={() => navigate(ROUTES.browse)}>
              Back to browse
            </Button>
          }
          description="This member page is unavailable or the link is incorrect."
          icon="user"
          title="Member not found"
        />
      </>
    );
  }

  const institution = profile.institution.trim() || "Campus member";
  const isSelf = user?.uid === profile.uid;
  const listingCountLabel = isListingsLoading
    ? "—"
    : listings.length === 1
      ? "1 current listing"
      : `${listings.length} current listings`;
  const standingTone = STANDING_TONE[profile.accountStatus] ?? "neutral";

  return (
    <div className="space-y-7">
      <DocumentHead seo={seo} />
      <Breadcrumbs
        items={[
          { label: "Home", to: ROUTES.home },
          { label: "Browse", to: ROUTES.browse },
          { label: profile.displayName },
        ]}
      />

      <header className="panel overflow-hidden">
        <div className="relative h-20 bg-gradient-to-r from-brand-50 via-surface-subtle to-emerald-50 sm:h-24">
          <div className="app-grid absolute inset-0" />
        </div>
        <div className="flex flex-col gap-5 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-6">
          <div className="-mt-10 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end">
            <Avatar
              className="size-20 text-2xl shadow-sm ring-4 ring-white sm:size-24"
              name={profile.displayName}
              size="xl"
              src={profile.avatarUrl}
            />
            <div className="min-w-0 pb-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl tracking-tight text-campus-ink sm:text-3xl">
                  {profile.displayName}
                </h1>
                <Badge dot tone={standingTone}>
                  {accountStandingLabel(profile.accountStatus)}
                </Badge>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-campus-ink/60">
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="size-4 text-campus-ink/40" name="building" />
                  {institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="size-4 text-campus-ink/40" name="calendar" />
                  Joined {formatMonthYear(profile.createdAt)}
                </span>
              </p>
            </div>
          </div>

          {isSelf ? (
            <Button
              className="min-h-10 shrink-0"
              variant="secondary"
              onPress={() => navigate(ROUTES.profile)}
            >
              <Icon className="size-4" name="pencil" />
              Edit profile
            </Button>
          ) : null}
        </div>

        <dl className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
          <div className="bg-white px-5 py-4">
            <dt className="meta-label flex items-center gap-1.5">
              <Icon className="size-3.5" name="tag" />
              Active listings
            </dt>
            <dd className="mt-1.5 text-lg font-semibold text-campus-ink">{listingCountLabel}</dd>
          </div>
          <div className="bg-white px-5 py-4">
            <dt className="meta-label flex items-center gap-1.5">
              <Icon className="size-3.5" name="building" />
              Institution
            </dt>
            <dd className="mt-1.5 text-lg font-semibold text-campus-ink">{institution}</dd>
          </div>
          <div className="bg-white px-5 py-4">
            <dt className="meta-label flex items-center gap-1.5">
              <Icon className="size-3.5" name="shieldCheck" />
              Account standing
            </dt>
            <dd className="mt-1.5 text-lg font-semibold text-campus-ink">
              {accountStandingLabel(profile.accountStatus)}
            </dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="current-listings-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-display text-xl tracking-tight text-campus-ink"
              id="current-listings-heading"
            >
              Current listings
            </h2>
            <p className="mt-1 text-sm text-campus-ink/60">
              Active items published by {profile.displayName}.
            </p>
          </div>
          <p className="text-xs text-campus-ink/50">Listings update in real time</p>
        </div>

        {listingsError ? (
          <ErrorState message={listingsError} onRetry={() => void reloadListings()} />
        ) : null}

        <ListingGrid
          emptyDescription="This member has no active listings right now."
          emptyTitle="No current listings"
          isLoading={isListingsLoading}
          listings={listings}
        />
      </section>
    </div>
  );
}
