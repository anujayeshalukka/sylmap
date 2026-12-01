/**
 * Admin Panel Preview — workflow rules (pure functions, no I/O).
 *
 * Mirrors the approved role model for illustration only:
 * - Only the Syllabus Contributor submits, resubmits or cancels (cancel only before verification).
 * - Only the Super Admin verifies provenance, reviews (approve / return / reject) and explicitly publishes,
 *   each recorded as a separate audit entry.
 * - Publication requires approval; there is no unpublish action.
 * - Return, reject and cancel require a reason.
 *
 * This file must keep type-only imports so it can run under `node --test` (Node type stripping).
 */
import type {
  AuditAction,
  NewSubmissionInput,
  PreviewAction,
  PreviewRole,
  PreviewState,
  SubmissionStatus,
  WorkflowActionKind,
} from "./types";

export const ACTOR_NAMES: Record<PreviewRole, string> = {
  super_admin: "Sample Super Admin",
  contributor: "Sample Contributor",
};

const ALLOWED: Record<PreviewRole, Partial<Record<SubmissionStatus, WorkflowActionKind[]>>> = {
  contributor: {
    submitted: ["cancel"],
    returned: ["resubmit"],
  },
  super_admin: {
    submitted: ["verify", "return", "reject"],
    verified: ["approve", "return", "reject"],
    approved: ["publish"],
  },
};

const NEXT_STATUS: Record<WorkflowActionKind, SubmissionStatus> = {
  cancel: "cancelled",
  resubmit: "submitted",
  verify: "verified",
  approve: "approved",
  return: "returned",
  reject: "rejected",
  publish: "published",
};

const AUDIT_ACTION: Record<WorkflowActionKind, AuditAction> = {
  cancel: "cancelled",
  resubmit: "resubmitted",
  verify: "verified",
  approve: "approved",
  return: "returned",
  reject: "rejected",
  publish: "published",
};

export const REASON_REQUIRED: ReadonlySet<WorkflowActionKind> = new Set(["cancel", "return", "reject"]);

/** Actions the given role may take on a submission in the given status. */
export function allowedActions(role: PreviewRole, status: SubmissionStatus): WorkflowActionKind[] {
  return ALLOWED[role][status] ?? [];
}

/** True when the role may create new submissions (Contributor only). */
export function canSubmit(role: PreviewRole): boolean {
  return role === "contributor";
}

export function formatSampleId(n: number): string {
  return `SAMPLE-${String(n).padStart(4, "0")}`;
}

/**
 * Applies an action and returns the new state. Disallowed actions, missing reasons and invalid input
 * return the state unchanged (the UI never offers them; this is a second line of defence).
 */
export function reducePreview(state: PreviewState, action: PreviewAction, now: () => string): PreviewState {
  switch (action.type) {
    case "set-role":
      return state.role === action.role ? state : { ...state, role: action.role };

    case "submit": {
      if (!canSubmit(state.role) || !isValidInput(action.input)) return state;
      const at = now();
      const id = formatSampleId(state.nextNumber);
      return {
        ...state,
        nextNumber: state.nextNumber + 1,
        submissions: [
          {
            id,
            ...trimInput(action.input),
            contributor: ACTOR_NAMES.contributor,
            status: "submitted",
            submittedAt: at,
            updatedAt: at,
          },
          ...state.submissions,
        ],
        audit: [
          { id: `${id}-${state.audit.length + 1}`, at, actor: ACTOR_NAMES.contributor, role: "contributor", action: "submitted", submissionId: id },
          ...state.audit,
        ],
      };
    }

    case "workflow": {
      const target = state.submissions.find((s) => s.id === action.id);
      if (!target) return state;
      if (!allowedActions(state.role, target.status).includes(action.kind)) return state;
      const reason = action.reason?.trim();
      if (REASON_REQUIRED.has(action.kind) && !reason) return state;
      const at = now();
      return {
        ...state,
        submissions: state.submissions.map((s) =>
          s.id === target.id ? { ...s, status: NEXT_STATUS[action.kind], updatedAt: at } : s,
        ),
        audit: [
          {
            id: `${target.id}-${state.audit.length + 1}`,
            at,
            actor: ACTOR_NAMES[state.role],
            role: state.role,
            action: AUDIT_ACTION[action.kind],
            submissionId: target.id,
            ...(reason ? { reason } : {}),
          },
          ...state.audit,
        ],
      };
    }

    case "reset":
      // Handled by the store, which owns the initial sample data.
      return state;
  }
}

function isValidInput(input: NewSubmissionInput): boolean {
  return [input.title, input.university, input.programme, input.regulation, input.documentName].every(
    (v) => v.trim().length > 0,
  );
}

function trimInput(input: NewSubmissionInput): NewSubmissionInput {
  return {
    title: input.title.trim(),
    university: input.university.trim(),
    programme: input.programme.trim(),
    regulation: input.regulation.trim(),
    coverage: input.coverage.trim(),
    sourceType: input.sourceType.trim(),
    sourceReference: input.sourceReference.trim(),
    applicability: input.applicability.trim(),
    documentName: input.documentName.trim(),
  };
}

/** Deterministic display format (UTC) so server and client render identical text. */
export function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} UTC`;
}
