/**
 * Admin Panel Preview — view-model types shared by the UI components, the workflow rules and the
 * (replaceable) data source.
 *
 * Illustrative only. These are NOT the January Admin MVP data model or status codes (D4/D5 remain pending
 * Product Owner decisions). The January implementation is expected to map its API responses onto these
 * view models (or adjust them) rather than reuse the simulated store.
 */

export type AdminRole = "super_admin" | "contributor";

/** Illustrative workflow states. To be aligned with the D5 decision before the January release. */
export type SubmissionStatus =
  | "submitted" // awaiting provenance verification
  | "verified" // awaiting academic review
  | "approved" // awaiting explicit publication
  | "published"
  | "returned" // returned to the Contributor for correction
  | "rejected"
  | "cancelled";

/** One syllabus submission as the UI displays it. */
export interface Submission {
  id: string;
  title: string;
  university: string;
  programme: string;
  regulation: string;
  coverage: string;
  sourceType: string;
  /** Displayed as plain text only — never fetched or linked by the UI. */
  sourceReference: string;
  applicability: string;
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
  role: AdminRole;
  action: AuditAction;
  submissionId: string;
  reason?: string;
}

/** Choices offered by the submission form. Supplied by the data source (sample lists in the preview). */
export interface ReferenceOptions {
  universities: string[];
  programmes: string[];
  regulations: string[];
  sourceTypes: string[];
  /** Selectable documents. In the preview these are placeholders; the MVP would use a real file upload. */
  documents: string[];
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

/** State held by the simulated preview store (prototype only). */
export interface PreviewState {
  role: AdminRole;
  submissions: Submission[];
  audit: AuditEntry[];
  /** Counter for SAMPLE-#### ids of new simulated submissions. */
  nextNumber: number;
}

export type PreviewAction =
  | { type: "set-role"; role: AdminRole }
  | { type: "submit"; input: NewSubmissionInput }
  | { type: "workflow"; kind: WorkflowActionKind; id: string; reason?: string }
  | { type: "reset" };
