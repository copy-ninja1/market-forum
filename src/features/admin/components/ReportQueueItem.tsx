import { Card } from "@heroui/react";
import { Link } from "react-router-dom";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { listingDetailsPath } from "@/constants/route.constants";
import { ModerateReportForm } from "@/features/admin/components/ModerateReportForm";
import {
  REPORT_REASON_LABELS,
  type ReportQueueItemProps,
} from "@/features/admin/types/admin.interfaces";
import type { ReportStatus } from "@/features/reports/types/report.types";
import { formatRelativeDate } from "@/utils/date.utils";

const STATUS_META: Record<ReportStatus, { label: string; tone: BadgeTone }> = {
  open: { label: "Open", tone: "warning" },
  reviewing: { label: "In review", tone: "info" },
  resolved: { label: "Resolved", tone: "success" },
  dismissed: { label: "Dismissed", tone: "neutral" },
};

export function ReportQueueItem({
  report,
  listingTitle,
  isListingLoading,
  isModerating,
  onModerate,
}: ReportQueueItemProps) {
  const listingLabel = isListingLoading ? "Loading listing…" : (listingTitle ?? "Listing unavailable");
  const statusMeta = STATUS_META[report.status];

  return (
    <Card className="panel shadow-none">
      <Card.Content className="space-y-4 p-5 md:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="danger">{REPORT_REASON_LABELS[report.reasonCode]}</Badge>
              <Badge dot tone={statusMeta.tone}>
                {statusMeta.label}
              </Badge>
              <span className="text-xs text-campus-ink/50">
                Report #{report.id.slice(0, 8)} · {formatRelativeDate(report.createdAt)}
              </span>
            </div>
            <h2 className="font-display text-xl text-campus-ink">
              {REPORT_REASON_LABELS[report.reasonCode]}
            </h2>
            <p className="flex flex-wrap items-center gap-1.5 text-sm text-campus-ink/75">
              <Icon className="size-4 shrink-0 text-campus-ink/40" name="tag" />
              Listing:{" "}
              <Link
                className="font-semibold text-brand-700 hover:text-brand-800 hover:underline"
                to={listingDetailsPath(report.listingId)}
              >
                {listingLabel}
              </Link>
            </p>
          </div>
        </div>

        {report.details ? (
          <blockquote className="rounded-lg border border-line bg-surface-subtle px-4 py-3 text-sm leading-relaxed text-campus-ink/75">
            <span className="meta-label mb-1 block">Reporter note</span>
            {report.details}
          </blockquote>
        ) : (
          <p className="rounded-lg border border-dashed border-line px-4 py-3 text-sm italic text-campus-ink/55">
            No additional details provided.
          </p>
        )}

        <div className="border-t border-line pt-4">
          <ModerateReportForm
            isSubmitting={isModerating}
            reportId={report.id}
            onSubmit={(input) => onModerate(input)}
          />
        </div>
      </Card.Content>
    </Card>
  );
}
