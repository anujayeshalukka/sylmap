"use client";

import { usePreview } from "@/lib/admin-preview/store";
import type { Submission } from "@/lib/admin-preview/types";
import { REASON_REQUIRED, allowedActions } from "@/lib/admin-preview/workflow";
import { SubmissionDetail } from "../ui/SubmissionDetail";
import { WorkflowPanel } from "../ui/WorkflowPanel";
import { SampleTag } from "./PreviewBanner";
import { PREVIEW_AUDIT_LABELS, PREVIEW_STATUS_LABELS } from "./previewLabels";

/**
 * Connects SubmissionDetail and WorkflowPanel to the simulated store and the workflow rules (prototype).
 * The January MVP would provide the same props from its API (permitted actions from the server).
 */
export function ConnectedSubmissionDetail({ submission }: { submission: Submission }) {
  const { state, dispatch } = usePreview();
  return (
    <SubmissionDetail
      submission={submission}
      history={state.audit.filter((a) => a.submissionId === submission.id)}
      badges={<SampleTag />}
      historyTitle="History (illustrative)"
      statusLabels={PREVIEW_STATUS_LABELS}
      auditLabels={PREVIEW_AUDIT_LABELS}
      document={
        <div className="rounded-card border border-dashed border-line/25 bg-canvas/50 p-4 text-sm">
          <span className="font-semibold text-fg-secondary">{submission.documentName}</span>
          <span className="block text-xs text-fg-muted">Document preview placeholder — no file exists in this preview.</span>
        </div>
      }
      actions={
        <WorkflowPanel
          key={submission.id}
          submissionId={submission.id}
          status={submission.status}
          role={state.role}
          actions={allowedActions(state.role, submission.status)}
          requiresReason={(kind) => REASON_REQUIRED.has(kind)}
          onAction={(kind, reason) => dispatch({ type: "workflow", kind, id: submission.id, reason })}
          labelSuffix="(simulated)"
          confirmationText="recorded in the audit history (simulated)."
        />
      }
    />
  );
}
