import type { ReactNode } from "react";
import { FileText } from "lucide-react";
import { Card } from "@/components/ui";
import type { AuditEntry, Submission } from "@/lib/admin-preview/types";
import { formatTime } from "@/lib/admin-preview/format";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { AUDIT_LABELS, StatusPill, type AuditLabels, type StatusLabels } from "./StatusPill";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <dt className={cn(typography.overline, "text-fg-muted")}>{label}</dt>
      <dd className="text-sm text-fg-body break-words">{children}</dd>
    </div>
  );
}

export interface SubmissionDetailProps {
  submission: Submission;
  /** History entries for this submission, newest first. */
  history: AuditEntry[];
  /** Extra markers next to the title (e.g. a SAMPLE tag in the preview). */
  badges?: ReactNode;
  /** Document area. Defaults to a placeholder; the MVP would pass a real document viewer or link. */
  document?: ReactNode;
  /** Actions area, e.g. a <WorkflowPanel>. */
  actions?: ReactNode;
  historyTitle?: string;
  /** Optional wording overrides. */
  statusLabels?: StatusLabels;
  auditLabels?: AuditLabels;
}

/** Metadata, document area, actions and history for one submission. Reusable by the January Admin MVP. */
export function SubmissionDetail({
  submission,
  history,
  badges,
  document,
  actions,
  historyTitle = "History",
  statusLabels,
  auditLabels = AUDIT_LABELS,
}: SubmissionDetailProps) {
  return (
    <Card className="flex flex-col gap-4 p-4" aria-label={`Details for ${submission.id}`}>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className={cn(typography.h3, "text-fg")}>{submission.title}</h2>
        {badges}
        <StatusPill status={submission.status} labels={statusLabels} />
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field label="Reference">{submission.id}</Field>
        <Field label="University">{submission.university}</Field>
        <Field label="Programme">{submission.programme}</Field>
        <Field label="Regulation / scheme">{submission.regulation}</Field>
        <Field label="Coverage">{submission.coverage || "—"}</Field>
        <Field label="Submitted by">{submission.contributor}</Field>
        <Field label="Source type">{submission.sourceType || "—"}</Field>
        <Field label="Source reference (text only)">{submission.sourceReference || "—"}</Field>
        <div className="sm:col-span-2">
          <Field label="Applicability (as printed)">{submission.applicability || "—"}</Field>
        </div>
      </dl>

      {document ?? (
        <div className="flex items-center gap-3 rounded-card border border-dashed border-line/25 bg-canvas/50 p-4">
          <FileText className="w-8 h-8 shrink-0 text-fg-faint" aria-hidden />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-fg-secondary">{submission.documentName}</span>
            <span className="text-xs text-fg-muted">Document preview placeholder.</span>
          </div>
        </div>
      )}

      {actions}

      <section aria-label="Submission history" className="flex flex-col gap-2">
        <h3 className={cn(typography.label, "text-fg")}>{historyTitle}</h3>
        <ol className="flex flex-col gap-1.5">
          {history.map((entry) => (
            <li key={entry.id} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 text-xs">
              <span className="text-fg-muted whitespace-nowrap">{formatTime(entry.at)}</span>
              <span className="text-fg-body">
                <span className="font-semibold">{auditLabels[entry.action]}</span> — {entry.actor}
                {entry.reason && <span className="text-fg-secondary"> · Reason: {entry.reason}</span>}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </Card>
  );
}
