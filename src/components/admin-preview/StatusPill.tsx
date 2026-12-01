import { Badge, type BadgeProps } from "@/components/ui";
import type { AuditAction, SubmissionStatus } from "@/lib/admin-preview/types";

/** Illustrative status labels (not the January MVP status codes; D5 is pending). */
export const STATUS_LABELS: Record<SubmissionStatus, string> = {
  submitted: "Awaiting verification",
  verified: "Awaiting academic review",
  approved: "Approved — awaiting publication",
  published: "Published (simulated)",
  returned: "Returned for correction",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

const STATUS_VARIANT: Record<SubmissionStatus, NonNullable<BadgeProps["variant"]>> = {
  submitted: "default",
  verified: "default",
  approved: "brand",
  published: "verified",
  returned: "warning",
  rejected: "danger",
  cancelled: "danger",
};

export const AUDIT_LABELS: Record<AuditAction, string> = {
  submitted: "Submitted for review",
  resubmitted: "Resubmitted after correction",
  cancelled: "Cancelled submission",
  verified: "Verified provenance",
  approved: "Approved after academic review",
  returned: "Returned for correction",
  rejected: "Rejected",
  published: "Published (simulated)",
};

export function StatusPill({ status }: { status: SubmissionStatus }) {
  return (
    <Badge variant={STATUS_VARIANT[status]} size="md" className="whitespace-nowrap">
      {STATUS_LABELS[status]}
    </Badge>
  );
}

/** Marks every sample record so it cannot be mistaken for real data. */
export function SampleTag() {
  return (
    <span className="inline-flex items-center rounded-full border border-warning/40 px-1.5 py-px text-micro font-bold uppercase tracking-wider text-warning">
      Sample
    </span>
  );
}
