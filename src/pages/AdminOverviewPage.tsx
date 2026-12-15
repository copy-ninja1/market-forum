import { Button } from "@heroui/react";
import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { ROUTES } from "@/constants/route.constants";
import { useModerationQueue } from "@/features/admin/hooks/useModerationQueue";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { REPORT_REASON_LABELS } from "@/features/reports/constants/report.constants";
import type { ReportStatus } from "@/features/reports/types/report.types";
import { adminPageSeo, DocumentHead, useSiteSeoConfig } from "@/seo";
import { formatRelativeDate } from "@/utils/date.utils";

const REPORT_STATUS_META: Record<ReportStatus, { label: string; tone: BadgeTone }> = {
  open: { label: "Open", tone: "warning" },
  reviewing: { label: "In review", tone: "info" },
  resolved: { label: "Resolved", tone: "success" },
  dismissed: { label: "Dismissed", tone: "neutral" },
};

const CONSOLE_SHORTCUTS: readonly {
  title: string;
  description: string;
  to: string;
  icon: IconName;
  tone: string;
}[] = [
  {
    title: "Moderation queue",
    description: "Review student reports and record outcomes.",
    to: ROUTES.adminReports,
    icon: "flag",
    tone: "bg-amber-50 text-amber-700 ring-amber-100",
  },
  {
    title: "Categories",
    description: "Create and manage the catalog taxonomy.",
    to: ROUTES.adminCategories,
    icon: "folder",
    tone: "bg-brand-50 text-brand-700 ring-brand-100",
  },
  {
    title: "Marketplace board",
    description: "View the public listings experience.",
    to: ROUTES.browse,
    icon: "search",
    tone: "bg-sky-50 text-sky-700 ring-sky-100",
  },
  {
    title: "Trust & safety",
    description: "Check the public community guidelines.",
    to: ROUTES.safety,
    icon: "shieldCheck",
    tone: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  },
];

const SECURITY_CHECKS = [
  {
    title: "Role-gated console",
    description: "Admin routes and Firestore writes require an administrator role claim.",
  },
  {
    title: "Audited moderation",
    description: "Every hide, remove, or dismiss action records a reviewer and a written reason.",
  },
  {
    title: "Verified accounts",
    description: "Campus email verification and account status checks protect board access.",
  },
] as const;

export function AdminOverviewPage() {
  const navigate = useNavigate();
  const { appName, siteUrl } = useSiteSeoConfig();
  const seo = adminPageSeo(siteUrl, appName, "/admin", "Admin overview");
  const {
    reports,
    listingMeta,
    isLoading: isQueueLoading,
    error: queueError,
    reload: reloadQueue,
  } = useModerationQueue();
  const {
    categories,
    isLoading: isCategoriesLoading,
    error: categoriesError,
    reload: reloadCategories,
  } = useCategories();

  const openCount = reports.filter((report) => report.status === "open").length;
  const reviewingCount = reports.filter((report) => report.status === "reviewing").length;
  const activeCategories = categories.filter((category) => category.isActive);
  const queueIsClear = !isQueueLoading && !queueError && reports.length === 0;

  const recentReports = useMemo(
    () =>
      [...reports]
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 4),
    [reports],
  );

  const topCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder).slice(0, 5),
    [categories],
  );

  const handleRefresh = () => {
    void reloadQueue();
    void reloadCategories();
  };

  return (
    <div className="space-y-7">
      <DocumentHead seo={seo} />
      <PageHeader
        actions={
          <Button variant="secondary" onPress={handleRefresh}>
            <Icon className="size-4" name="sparkles" />
            Refresh data
          </Button>
        }
        breadcrumbs={[{ label: "Admin console" }]}
        description="Monitor moderation workload, catalog health, and platform safeguards from one place."
        eyebrow="Administration"
        title="Console overview"
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          hint="Awaiting first review"
          icon="flag"
          label="Open reports"
          tone={openCount > 0 ? "warning" : "success"}
          value={isQueueLoading ? "—" : openCount}
        />
        <StatCard
          hint="Currently being investigated"
          icon="eye"
          label="In review"
          tone="neutral"
          value={isQueueLoading ? "—" : reviewingCount}
        />
        <StatCard
          hint="Available to sellers"
          icon="folder"
          label="Active categories"
          tone="brand"
          value={isCategoriesLoading ? "—" : activeCategories.length}
        />
        <StatCard
          hint={
            isQueueLoading
              ? "Checking queue"
              : queueIsClear
                ? "No reports waiting"
                : "Reports need moderator attention"
          }
          icon="shieldCheck"
          label="Queue status"
          tone={queueIsClear ? "success" : "warning"}
          value={isQueueLoading ? "—" : queueIsClear ? "Clear" : "Action"}
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <section className="panel overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-campus-ink">Moderation queue preview</h2>
                <p className="mt-0.5 text-xs text-campus-ink/55">
                  Newest unresolved reports across the marketplace.
                </p>
              </div>
              <Link
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
                to={ROUTES.adminReports}
              >
                Open queue
                <Icon className="size-3.5" name="arrowRight" />
              </Link>
            </div>

            {isQueueLoading ? (
              <LoadingState message="Loading moderation queue…" />
            ) : queueError ? (
              <div className="p-5">
                <ErrorState message={queueError} onRetry={() => void reloadQueue()} />
              </div>
            ) : recentReports.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  description="There are no open reports right now. New student reports will show up here."
                  icon="shieldCheck"
                  title="Queue is clear"
                />
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {recentReports.map((report) => {
                  const statusMeta = REPORT_STATUS_META[report.status];
                  const meta = listingMeta[report.listingId];
                  return (
                    <li key={report.id} className="px-5 py-3.5 transition hover:bg-surface-subtle/60">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="danger">{REPORT_REASON_LABELS[report.reasonCode]}</Badge>
                        <Badge dot tone={statusMeta.tone}>
                          {statusMeta.label}
                        </Badge>
                        <span className="ml-auto text-xs text-campus-ink/50">
                          {formatRelativeDate(report.createdAt)}
                        </span>
                      </div>
                      <p className="mt-2 truncate text-sm font-medium text-campus-ink">
                        {meta?.isLoading
                          ? "Loading listing…"
                          : (meta?.title ?? "Listing unavailable or deleted")}
                      </p>
                      {report.details ? (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-campus-ink/60">
                          {report.details}
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-campus-ink">Console shortcuts</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {CONSOLE_SHORTCUTS.map((shortcut) => (
                <Link
                  key={shortcut.to}
                  className="panel group flex items-start gap-3.5 p-4 transition hover:border-brand-200 hover:shadow-md"
                  to={shortcut.to}
                >
                  <span
                    aria-hidden
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg ring-1 ${shortcut.tone}`}
                  >
                    <Icon className="size-5" name={shortcut.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-campus-ink">
                      {shortcut.title}
                      <Icon
                        className="size-3.5 text-campus-ink/30 transition group-hover:translate-x-0.5 group-hover:text-brand-600"
                        name="arrowRight"
                      />
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-campus-ink/60">
                      {shortcut.description}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="panel overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-campus-ink">Categories</h2>
                <p className="mt-0.5 text-xs text-campus-ink/55">
                  {isCategoriesLoading
                    ? "Loading catalog…"
                    : `${activeCategories.length} active of ${categories.length} total`}
                </p>
              </div>
              <Button
                className="min-h-8"
                size="sm"
                variant="secondary"
                onPress={() => navigate(ROUTES.adminCategories)}
              >
                Manage
              </Button>
            </div>

            {isCategoriesLoading ? (
              <LoadingState message="Loading categories…" />
            ) : categoriesError ? (
              <div className="p-5">
                <ErrorState message={categoriesError} onRetry={() => void reloadCategories()} />
              </div>
            ) : topCategories.length === 0 ? (
              <p className="px-5 py-6 text-sm text-campus-ink/60">
                No categories created yet. Add one from the Categories page.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {topCategories.map((category) => (
                  <li
                    key={category.id}
                    className="flex items-center justify-between gap-3 px-5 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-campus-ink">
                        {category.name}
                      </p>
                      <p className="truncate text-xs text-campus-ink/50">/{category.slug}</p>
                    </div>
                    <Badge dot tone={category.isActive ? "success" : "neutral"}>
                      {category.isActive ? "Active" : "Hidden"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="shield" />
              Security posture
            </h2>
            <ul className="mt-4 space-y-4">
              {SECURITY_CHECKS.map((check) => (
                <li key={check.title} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                  >
                    <Icon className="size-3" name="check" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-campus-ink">{check.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-campus-ink/60">
                      {check.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
