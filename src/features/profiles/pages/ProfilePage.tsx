import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES, memberPath } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ProfileForm } from "@/features/profiles/components/ProfileForm";
import { profileService } from "@/features/profiles/services/profileService";
import type { UpdateProfileSchema } from "@/features/profiles/schemas/profileSchemas";
import { DocumentHead, profilePageSeo, useSiteSeoConfig } from "@/seo";
import { formatMonthYear } from "@/utils/date.utils";

const PROFILE_TIPS = [
  "Use the name classmates know you by.",
  "Keep a reachable contact detail for quick replies.",
  "Check your public page to preview how buyers see you.",
] as const;

export function ProfilePage() {
  const navigate = useNavigate();
  const { profile, user, isLoading, refreshProfile } = useAuth();
  const { appName, siteUrl } = useSiteSeoConfig();
  const seo = profilePageSeo(siteUrl, appName);

  if (isLoading) {
    return (
      <>
        <DocumentHead seo={seo} />
        <LoadingState message="Loading profile…" />
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <DocumentHead seo={seo} />
        <ErrorState
          message="We could not load your profile. Try signing out and back in."
          title="Profile unavailable"
        />
      </>
    );
  }

  const handleSubmit = async (values: UpdateProfileSchema) => {
    await profileService.updateProfile(profile.uid, values);
    await refreshProfile();
  };

  const isVerified = Boolean(user?.emailVerified);

  return (
    <div className="space-y-7">
      <DocumentHead seo={seo} />
      <PageHeader
        actions={
          <Button variant="secondary" onPress={() => navigate(memberPath(profile.uid))}>
            <Icon className="size-4" name="eye" />
            View public page
          </Button>
        }
        breadcrumbs={[{ label: "Dashboard", to: ROUTES.dashboard }, { label: "Profile" }]}
        description="Your display name and institution appear on your public page, with your current listings. Contact details stay on each listing you publish."
        eyebrow="Account"
        title="Your profile"
      />

      <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="panel overflow-hidden">
            <div className="relative border-b border-line bg-gradient-to-br from-brand-50 via-white to-surface-subtle px-5 pb-5 pt-6">
              <Avatar
                className="ring-4 ring-white"
                name={profile.displayName}
                size="xl"
                src={profile.avatarUrl}
              />
              <h2 className="font-display mt-3 text-xl tracking-tight text-campus-ink">
                {profile.displayName}
              </h2>
              <p className="mt-0.5 text-sm text-campus-ink/60">
                {profile.institution || "Campus member"}
              </p>
              <div className="mt-3">
                <Badge dot tone={isVerified ? "success" : "warning"}>
                  {isVerified ? "Email verified" : "Email unverified"}
                </Badge>
              </div>
            </div>

            <dl className="divide-y divide-line px-5">
              <div className="py-3">
                <dt className="meta-label">Email</dt>
                <dd className="mt-1 break-all text-sm text-campus-ink/75">
                  {profile.email || "Not provided"}
                </dd>
              </div>
              <div className="py-3">
                <dt className="meta-label">Institution</dt>
                <dd className="mt-1 text-sm text-campus-ink/75">
                  {profile.institution || "Campus member"}
                </dd>
              </div>
              <div className="py-3">
                <dt className="meta-label">Member since</dt>
                <dd className="mt-1 text-sm text-campus-ink/75">
                  {formatMonthYear(profile.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="panel p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="sparkles" />
              Profile tips
            </h2>
            <ul className="mt-3 space-y-2.5">
              {PROFILE_TIPS.map((tip) => (
                <li key={tip} className="flex gap-2 text-xs leading-relaxed text-campus-ink/65">
                  <Icon className="mt-0.5 size-3.5 shrink-0 text-emerald-600" name="check" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="panel min-w-0 p-5 md:p-8">
          <div className="mb-6 border-b border-line pb-5">
            <h2 className="font-display text-lg text-campus-ink">Profile details</h2>
            <p className="mt-1 text-sm text-campus-ink/60">
              Update how you appear to buyers across the marketplace.
            </p>
          </div>
          <ProfileForm profile={profile} onSubmit={handleSubmit} />
        </section>
      </div>
    </div>
  );
}
