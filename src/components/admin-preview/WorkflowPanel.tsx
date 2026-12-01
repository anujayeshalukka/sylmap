"use client";

import { useState } from "react";
import { Button, type ButtonVariant } from "@/components/ui";
import { usePreview } from "@/lib/admin-preview/store";
import type { SampleSubmission, WorkflowActionKind } from "@/lib/admin-preview/types";
import { REASON_REQUIRED, allowedActions } from "@/lib/admin-preview/workflow";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";

const ACTION_LABELS: Record<WorkflowActionKind, string> = {
  verify: "Verify provenance",
  approve: "Approve",
  return: "Return for correction",
  reject: "Reject",
  publish: "Publish",
  cancel: "Cancel submission",
  resubmit: "Resubmit",
};

const ACTION_VARIANT: Record<WorkflowActionKind, ButtonVariant> = {
  verify: "secondary",
  approve: "secondary",
  publish: "primary",
  resubmit: "secondary",
  return: "neutral",
  reject: "danger",
  cancel: "danger",
};

function waitingMessage(submission: SampleSubmission, role: "super_admin" | "contributor"): string {
  switch (submission.status) {
    case "published":
      return "Published records cannot be unpublished. Corrections would use a replacement submission (January release).";
    case "rejected":
    case "cancelled":
      return "This submission is closed. No further actions are available.";
    case "returned":
      return "Waiting for the Syllabus Contributor to correct and resubmit.";
    default:
      return role === "contributor"
        ? "Waiting for the Super Admin. Only the Super Admin can verify, review, approve and publish."
        : "No action available for this status.";
  }
}

/** Actions the current simulated role may take on one submission. */
export function WorkflowPanel({ submission }: { submission: SampleSubmission }) {
  const { state, dispatch } = usePreview();
  const [pending, setPending] = useState<WorkflowActionKind | null>(null);
  const [reason, setReason] = useState("");
  const [lastAction, setLastAction] = useState<string | null>(null);
  const actions = allowedActions(state.role, submission.status);

  const run = (kind: WorkflowActionKind, withReason?: string) => {
    dispatch({ type: "workflow", kind, id: submission.id, reason: withReason });
    setLastAction(`${ACTION_LABELS[kind]} — recorded in the audit history (simulated).`);
    setPending(null);
    setReason("");
  };

  return (
    <section aria-label="Workflow actions" className="flex flex-col gap-2 rounded-card border border-line/10 bg-surface-inner/60 p-3">
      <h3 className={cn(typography.label, "text-fg")}>Actions</h3>

      {actions.length === 0 ? (
        <p className={cn(typography.bodySecondary, "text-fg-muted")}>{waitingMessage(submission, state.role)}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {actions.map((kind) => (
            <Button
              key={kind}
              variant={ACTION_VARIANT[kind]}
              size="sm"
              aria-pressed={pending === kind || undefined}
              onClick={() => (REASON_REQUIRED.has(kind) ? setPending(kind) : run(kind))}
            >
              {ACTION_LABELS[kind]} (simulated)
            </Button>
          ))}
        </div>
      )}

      {pending && (
        <div className="flex flex-col gap-2 rounded-card border border-line/15 bg-canvas/60 p-3">
          <label htmlFor={`reason-${submission.id}`} className="text-xs font-semibold text-fg-secondary">
            Reason for “{ACTION_LABELS[pending]}” (required)
          </label>
          <textarea
            id={`reason-${submission.id}`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            className="w-full rounded-card border border-line/20 bg-canvas/80 px-3 py-2 text-sm text-fg outline-none focus:border-accent"
            placeholder="Sample reason"
          />
          <div className="flex gap-2">
            <Button variant={ACTION_VARIANT[pending]} size="sm" disabled={!reason.trim()} onClick={() => run(pending, reason)}>
              Confirm (simulated)
            </Button>
            <Button variant="ghost" size="sm" onClick={() => { setPending(null); setReason(""); }}>
              Back
            </Button>
          </div>
        </div>
      )}

      {lastAction && (
        <p role="status" className="text-xs text-success-soft">
          {lastAction}
        </p>
      )}
    </section>
  );
}
