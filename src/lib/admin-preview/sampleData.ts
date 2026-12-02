/**
 * Admin Panel Preview — generic SAMPLE data.
 *
 * Every value is a placeholder. No real university, programme, regulation, course code, person or source
 * document is represented. Must keep type-only imports so it can run under `node --test`.
 */
import type { AuditAction, AuditEntry, PreviewState, ReferenceOptions, Submission, SubmissionStatus } from "./types";

const SAMPLE_UNIVERSITIES = ["Sample University A", "Sample University B"] as const;
const SAMPLE_PROGRAMMES = ["Sample UG Engineering Programme 1", "Sample UG Engineering Programme 2"] as const;
const SAMPLE_REGULATIONS = ["REG-SAMPLE-2024", "REG-SAMPLE-2025"] as const;
const SAMPLE_SOURCE_TYPES = [
  "Official university website (sample)",
  "Official university notification (sample)",
] as const;
const SAMPLE_DOCUMENTS = [
  "sample-syllabus-placeholder-A.pdf",
  "sample-syllabus-placeholder-B.pdf",
  "sample-syllabus-placeholder-C.pdf",
] as const;

/** Sample choices for the submission form. The only place the UI receives reference lists from. */
export const SAMPLE_OPTIONS: ReferenceOptions = {
  universities: [...SAMPLE_UNIVERSITIES],
  programmes: [...SAMPLE_PROGRAMMES],
  regulations: [...SAMPLE_REGULATIONS],
  sourceTypes: [...SAMPLE_SOURCE_TYPES],
  documents: [...SAMPLE_DOCUMENTS],
};

const SUPER_ADMIN = "Sample Super Admin";
const CONTRIBUTOR = "Sample Contributor";

interface Seed {
  n: number;
  status: SubmissionStatus;
  day: number;
  university: number;
  programme: number;
  regulation: number;
  /** Workflow steps after submission, in order, with optional reasons. */
  steps: Array<{ action: AuditAction; reason?: string }>;
}

const SEEDS: Seed[] = [
  { n: 1, status: "published", day: 9, university: 0, programme: 0, regulation: 1, steps: [{ action: "verified" }, { action: "approved" }, { action: "published" }] },
  { n: 2, status: "published", day: 10, university: 1, programme: 1, regulation: 1, steps: [{ action: "verified" }, { action: "approved" }, { action: "published" }] },
  { n: 3, status: "approved", day: 12, university: 0, programme: 1, regulation: 0, steps: [{ action: "verified" }, { action: "approved" }] },
  { n: 4, status: "verified", day: 14, university: 1, programme: 0, regulation: 1, steps: [{ action: "verified" }] },
  {
    n: 5,
    status: "returned",
    day: 15,
    university: 0,
    programme: 0,
    regulation: 0,
    steps: [{ action: "verified" }, { action: "returned", reason: "Sample reason: semester coverage does not match the document." }],
  },
  {
    n: 6,
    status: "rejected",
    day: 16,
    university: 1,
    programme: 1,
    regulation: 0,
    steps: [{ action: "rejected", reason: "Sample reason: source could not be confirmed as official." }],
  },
  { n: 7, status: "submitted", day: 18, university: 0, programme: 1, regulation: 1, steps: [] },
  { n: 8, status: "submitted", day: 19, university: 1, programme: 0, regulation: 1, steps: [] },
];

function iso(day: number, hour: number): string {
  return new Date(Date.UTC(2026, 10, day, hour, 0, 0)).toISOString();
}

function sampleId(n: number): string {
  return `SAMPLE-${String(n).padStart(4, "0")}`;
}

/** Builds a fresh copy of the initial sample state (used on load and on "Reset sample data"). */
export function createInitialState(): PreviewState {
  const submissions: Submission[] = [];
  const audit: AuditEntry[] = [];

  for (const seed of SEEDS) {
    const id = sampleId(seed.n);
    const submittedAt = iso(seed.day, 9);
    let updatedAt = submittedAt;
    audit.push({ id: `${id}-s`, at: submittedAt, actor: CONTRIBUTOR, role: "contributor", action: "submitted", submissionId: id });
    seed.steps.forEach((step, i) => {
      updatedAt = iso(seed.day, 11 + i * 2);
      audit.push({
        id: `${id}-${i}`,
        at: updatedAt,
        actor: SUPER_ADMIN,
        role: "super_admin",
        action: step.action,
        submissionId: id,
        ...(step.reason ? { reason: step.reason } : {}),
      });
    });
    submissions.push({
      id,
      title: `Sample Syllabus Document ${String(seed.n).padStart(2, "0")}`,
      university: SAMPLE_UNIVERSITIES[seed.university],
      programme: SAMPLE_PROGRAMMES[seed.programme],
      regulation: SAMPLE_REGULATIONS[seed.regulation],
      coverage: `Semester ${((seed.n - 1) % 4) + 3} (sample)`,
      sourceType: SAMPLE_SOURCE_TYPES[seed.n % 2],
      sourceReference: `https://example.org/sample-source-${seed.n}`,
      applicability: "Sample statement: applicability as printed in the document would be recorded here.",
      documentName: SAMPLE_DOCUMENTS[seed.n % SAMPLE_DOCUMENTS.length],
      contributor: CONTRIBUTOR,
      status: seed.status,
      submittedAt,
      updatedAt,
    });
  }

  return {
    role: "super_admin",
    submissions: submissions.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)),
    audit: audit.sort((a, b) => b.at.localeCompare(a.at)),
    nextNumber: SEEDS.length + 1,
  };
}
