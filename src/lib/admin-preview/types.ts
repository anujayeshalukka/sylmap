/**
 * Admin Panel Preview — types for the in-memory sample data.
 *
 * Illustrative only. These are NOT the January Admin MVP data model or status codes (D4/D5 remain pending
 * Product Owner decisions); nothing here is persisted, sent to a server or used by the public website.
 */

export type PreviewRole = "super_admin" | "contributor";

/** Illustrative workflow states for the preview. */
export type SubmissionStatus =
  | "submitted" // awaiting provenance verification
  | "verified" // awaiting academic review
  | "approved" // awaiting explicit publication
  | "published" // simulated publication
  | "returned" // returned to the Contributor for correction
  | "rejected"
  | "cancelled";

export interface SampleSubmission {
  id: string;
  title: string;
  university: string;
  programme: string;
  regulation: string;
  coverage: string;
  sourceType: string;
  /** Shown as plain text only — never fetched or linked. */
  sourceReference: string;
  applicability: string;
  /** Placeholder name only — no file exists and nothing is uploaded. */
  documentName: string;
  contributor: string;
  status: SubmissionStatus;
  submittedAt: string;
  updatedAt: string;
}

export type AuditAction =
  | "submitted"
  | "resubmitted"
  | "cancelled"
  | "verified"
  | "approved"
  | "returned"
  | "rejected"
  | "published";

export interface AuditEntry {
  id: string;
  at: string;
  actor: string;
  role: PreviewRole;
  action: AuditAction;
  submissionId: string;
  reason?: string;
}

export interface PreviewState {
  role: PreviewRole;
  submissions: SampleSubmission[];
  audit: AuditEntry[];
  /** Counter for SAMPLE-#### ids of new simulated submissions. */
  nextNumber: number;
}

export interface NewSubmissionInput {
  title: string;
  university: string;
  programme: string;
  regulation: string;
  coverage: string;
  sourceType: string;
  sourceReference: string;
  applicability: string;
  documentName: string;
}

/** Workflow actions a role may take on a submission. */
export type WorkflowActionKind =
  | "cancel"
  | "resubmit"
  | "verify"
  | "approve"
  | "return"
  | "reject"
  | "publish";

export type PreviewAction =
  | { type: "set-role"; role: PreviewRole }
  | { type: "submit"; input: NewSubmissionInput }
  | { type: "workflow"; kind: WorkflowActionKind; id: string; reason?: string }
  | { type: "reset" };
