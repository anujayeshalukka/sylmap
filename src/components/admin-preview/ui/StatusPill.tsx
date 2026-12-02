import { Badge, type BadgeProps } from "@/components/ui";
import type { AuditAction, SubmissionStatus, WorkflowActionKind } from "@/lib/admin-preview/types";

/**
 * Display labels. Illustrative — to be aligned with the D5 status decision before the January release.
 * Kept in one place so the wording can change without touching components.
 */
export const STATUS_LABELS: Record<SubmissionStatus, string> = {
  submitted: "Awaiting verification",
  verified: "Awaiting academic review",
  approved: "Approved — awaiting publication",
  published: "Published",
  returned: "Returned for correction",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

export const AUDIT_LABELS: Record<AuditAction, string> = {
  submitted: "Submitted for review",
  resubmitted: "Resubmitted after correction",
  cancelled: "Cancelled submission",
  verified: "Verified provenance",
  approved: "Approved after academic review",
  returned: "Returned for correction",
  rejected: "Rejected",
  published: "Published",
};

export const ACTION_LABELS: Record<WorkflowActionKind, string> = {
  verify: "Verify provenance",
  approve: "Approve",
  return: "Return for correction",
  reject: "Reject",
  publish: "Publish",
  cancel: "Cancel submission",
  resubmit: "Resubmit",
};

export const ROLE_LABELS = { super_admin: "Super Admin", contributor: "Syllabus Contributor" } as const;

const STATUS_VARIANT: Record<SubmissionStatus, NonNullable<BadgeProps["variant"]>> = {
  submitted: "default",
  verified: "default",
  approved: "brand",
  published: "verified",
  returned: "warning",
  rejected: "danger",
  cancelled: "danger",
};

export type StatusLabels = Record<SubmissionStatus, string>;
export type AuditLabels = Record<AuditAction, string>;

/** Status badge. `labels` lets a caller override the wording (the preview marks publication as simulated). */
export function StatusPill({ status, labels = STATUS_LABELS }: { status: SubmissionStatus; labels?: StatusLabels }) {
  return (
    <Badge variant={STATUS_VARIANT[status]} size="md" className="whitespace-nowrap">
      {labels[status]}
    </Badge>
  );
}
