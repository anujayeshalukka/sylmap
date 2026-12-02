"use client";

import { useState } from "react";
import { Button, type ButtonVariant } from "@/components/ui";
import type { AdminRole, SubmissionStatus, WorkflowActionKind } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { ACTION_LABELS } from "./StatusPill";

const ACTION_VARIANT: Record<WorkflowActionKind, ButtonVariant> = {
  verify: "secondary",
  approve: "secondary",
  publish: "primary",
  resubmit: "secondary",
  return: "neutral",
  reject: "danger",
  cancel: "danger",
};

function waitingMessage(status: SubmissionStatus, role: AdminRole): string {
  switch (status) {
    case "published":
      return "Published records cannot be unpublished. Corrections use a replacement submission.";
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

export interface WorkflowPanelProps {
  submissionId: string;
  status: SubmissionStatus;
  role: AdminRole;
  /** Actions permitted by the workflow rules (computed by the caller, not by this component). */
  actions: WorkflowActionKind[];
  /** Whether an action needs a reason before it can be confirmed. */
  requiresReason: (kind: WorkflowActionKind) => boolean;
  onAction: (kind: WorkflowActionKind, reason?: string) => void;
  /** Appended to button labels, e.g. "(simulated)" in the preview. */
  labelSuffix?: string;
  /** Message shown after an action, e.g. "recorded in the audit history". */
  confirmationText?: string;
}

/**
 * Buttons for the permitted workflow actions, with a reason step where required.
 * Contains no workflow rules and no data access — reusable by the January Admin MVP.
 */
export function WorkflowPanel({
  submissionId,
  status,
  role,
  actions,
  requiresReason,
  onAction,
  labelSuffix,
  confirmationText = "Recorded in the audit history.",
}: WorkflowPanelProps) {
  const [pending, setPending] = useState<WorkflowActionKind | null>(null);
  const [reason, setReason] = useState("");
  const [lastAction, setLastAction] = useState<string | null>(null);
  const label = (kind: WorkflowActionKind) => (labelSuffix ? `${ACTION_LABELS[kind]} ${labelSuffix}` : ACTION_LABELS[kind]);

  const run = (kind: WorkflowActionKind, withReason?: string) => {
    onAction(kind, withReason);
    setLastAction(`${ACTION_LABELS[kind]} — ${confirmationText}`);
    setPending(null);
    setReason("");
  };

  return (
    <section aria-label="Workflow actions" className="flex flex-col gap-2 rounded-card border border-line/10 bg-surface-inner/60 p-3">
      <h3 className={cn(typography.label, "text-fg")}>Actions</h3>

      {actions.length === 0 ? (
        <p className={cn(typography.bodySecondary, "text-fg-muted")}>{waitingMessage(status, role)}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {actions.map((kind) => (
            <Button
              key={kind}
              variant={ACTION_VARIANT[kind]}
              size="sm"
              aria-pressed={pending === kind || undefined}
              onClick={() => (requiresReason(kind) ? setPending(kind) : run(kind))}
            >
              {label(kind)}
            </Button>
          ))}
        </div>
      )}

      {pending && (
        <div className="flex flex-col gap-2 rounded-card border border-line/15 bg-canvas/60 p-3">
          <label htmlFor={`reason-${submissionId}`} className="text-xs font-semibold text-fg-secondary">
            Reason for “{ACTION_LABELS[pending]}” (required)
          </label>
          <textarea
            id={`reason-${submissionId}`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            className="w-full rounded-card border border-line/20 bg-canvas/80 px-3 py-2 text-sm text-fg outline-none focus:border-accent"
          />
          <div className="flex gap-2">
            <Button variant={ACTION_VARIANT[pending]} size="sm" disabled={!reason.trim()} onClick={() => run(pending, reason)}>
              {labelSuffix ? `Confirm ${labelSuffix}` : "Confirm"}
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
