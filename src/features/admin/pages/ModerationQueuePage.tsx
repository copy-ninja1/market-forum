import { Button } from "@heroui/react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { ROUTES } from "@/constants/route.constants";
import { ReportQueueItem } from "@/features/admin/components/ReportQueueItem";
import { useModerationQueue } from "@/features/admin/hooks/useModerationQueue";
import type { ReportStatus } from "@/features/reports/types/report.types";
import { adminPageSeo, DocumentHead, useSiteSeoConfig } from "@/seo";

type QueueFilter = "all" | Extract<ReportStatus, "open" | "reviewing">;

const QUEUE_FILTERS: readonly { id: QueueFilter; label: string }[] = [
  { id: "all", label: "All reports" },
  { id: "open", label: "Open" },
  { id: "reviewing", label: "In review" },
];

export function ModerationQueuePage() {
  const { reports, listingMeta, isLoading, error, moderatingReportId, reload, moderate } =
    useModerationQueue();
  const { appName, siteUrl } = useSiteSeoConfig();
  const seo = adminPageSeo(siteUrl, appName, "/admin/reports", "Moderation queue");
  const [filter, setFilter] = useState<QueueFilter>("all");

  const openCount = reports.filter((report) => report.status === "open").length;
  const reviewingCount = reports.filter((report) => report.status === "reviewing").length;
  const needsActionCount = openCount + reviewingCount;

  const counts: Record<QueueFilter, number> = {
    all: reports.length,
    open: openCount,
    reviewing: reviewingCount,
  };

  const filteredReports = useMemo(
    () => (filter === "all" ? reports : reports.filter((report) => report.status === filter)),
    [filter, reports],
  );

  if (isLoading) {
    return (
      <>
        <DocumentHead seo={seo} />
        <LoadingState message="Loading reports…" />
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

  return (
    <div className="space-y-7">
      <DocumentHead seo={seo} />
      <PageHeader
        actions={
          <Button variant="secondary" onPress={() => void reload()}>
            <Icon className="size-4" name="sparkles" />
            Refresh queue
          </Button>
        }
        breadcrumbs={[
          { label: "Admin console", to: ROUTES.adminOverview },
          { label: "Moderation queue" },
        ]}
        description="Review student reports and record a reason when you hide or dismiss a listing."
        eyebrow="Trust & safety operations"
        title="Moderation queue"
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard
          hint="Reports waiting in this view"
          icon="flag"
          label="Total reports"
          tone="brand"
          value={reports.length}
        />
        <StatCard
          hint="Open or still in review"
          icon="clock"
          label="Needs action"
          tone={needsActionCount > 0 ? "warning" : "success"}
          value={needsActionCount}
        />
        <StatCard
          hint="Resolved or dismissed"
          icon="check"
          label="Closed"
          tone="neutral"
          value={reports.length - needsActionCount}
        />
      </div>

      {reports.length === 0 ? (
        <EmptyState
          description="New reports from students will appear here for review."
          icon="shieldCheck"
          title="Queue is clear"
        />
      ) : (
        <div className="space-y-4">
          <div className="panel flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
            <div
              aria-label="Filter reports by status"
              className="flex flex-wrap gap-1 rounded-lg bg-surface-subtle p-1"
              role="tablist"
            >
              {QUEUE_FILTERS.map((tab) => {
                const isActive = filter === tab.id;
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
                    onClick={() => setFilter(tab.id)}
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
            <p className="text-xs text-campus-ink/55">
              Every action is recorded against your administrator account.
            </p>
          </div>

          {filteredReports.length === 0 ? (
            <EmptyState
              action={
                <Button variant="secondary" onPress={() => setFilter("all")}>
                  Show all reports
                </Button>
              }
              description="No reports match this status filter."
              icon="search"
              title="Nothing in this view"
            />
          ) : (
            <ul className="space-y-4">
              {filteredReports.map((report) => {
                const meta = listingMeta[report.listingId];
                return (
                  <li key={report.id}>
                    <ReportQueueItem
                      isListingLoading={meta?.isLoading ?? true}
                      isModerating={moderatingReportId === report.id}
                      listingTitle={meta?.title ?? null}
                      report={report}
                      onModerate={(input) => moderate(report.id, input.action, input.reason)}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
