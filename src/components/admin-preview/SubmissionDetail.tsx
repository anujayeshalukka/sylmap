"use client";

import { FileText } from "lucide-react";
import { Card } from "@/components/ui";
import { usePreview } from "@/lib/admin-preview/store";
import type { SampleSubmission } from "@/lib/admin-preview/types";
import { formatTime } from "@/lib/admin-preview/workflow";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { AUDIT_LABELS, SampleTag, StatusPill } from "./StatusPill";
import { WorkflowPanel } from "./WorkflowPanel";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <dt className={cn(typography.overline, "text-fg-muted")}>{label}</dt>
      <dd className="text-sm text-fg-body break-words">{children}</dd>
    </div>
  );
}

/** Metadata, document placeholder, history and actions for one sample submission. */
export function SubmissionDetail({ submission }: { submission: SampleSubmission }) {
  const { state } = usePreview();
  const history = state.audit.filter((a) => a.submissionId === submission.id);

  return (
    <Card className="flex flex-col gap-4 p-4" aria-label={`Details for ${submission.id}`}>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className={cn(typography.h3, "text-fg")}>{submission.title}</h2>
        <SampleTag />
        <StatusPill status={submission.status} />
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

      <div className="flex items-center gap-3 rounded-card border border-dashed border-line/25 bg-canvas/50 p-4">
        <FileText className="w-8 h-8 shrink-0 text-fg-faint" aria-hidden />
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-fg-secondary">{submission.documentName}</span>
          <span className="text-xs text-fg-muted">Document preview placeholder — no file exists in this preview.</span>
        </div>
      </div>

      <WorkflowPanel submission={submission} />

      <section aria-label="Submission history" className="flex flex-col gap-2">
        <h3 className={cn(typography.label, "text-fg")}>History (illustrative)</h3>
        <ol className="flex flex-col gap-1.5">
          {history.map((entry) => (
            <li key={entry.id} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 text-xs">
              <span className="text-fg-muted whitespace-nowrap">{formatTime(entry.at)}</span>
              <span className="text-fg-body">
                <span className="font-semibold">{AUDIT_LABELS[entry.action]}</span> — {entry.actor}
                {entry.reason && <span className="text-fg-secondary"> · Reason: {entry.reason}</span>}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </Card>
  );
}
