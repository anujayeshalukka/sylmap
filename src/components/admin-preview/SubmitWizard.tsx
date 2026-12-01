"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { Button, Card, Input, Select, buttonClasses } from "@/components/ui";
import {
  SAMPLE_DOCUMENTS,
  SAMPLE_PROGRAMMES,
  SAMPLE_REGULATIONS,
  SAMPLE_SOURCE_TYPES,
  SAMPLE_UNIVERSITIES,
} from "@/lib/admin-preview/sampleData";
import { usePreview } from "@/lib/admin-preview/store";
import type { NewSubmissionInput } from "@/lib/admin-preview/types";
import { canSubmit, formatSampleId } from "@/lib/admin-preview/workflow";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { PreviewPageHeader } from "./PreviewPageHeader";

const STEPS = ["Sample document", "Metadata", "Provenance", "Applicability", "Review & submit"] as const;

const EMPTY: NewSubmissionInput = {
  documentName: "",
  title: "",
  university: SAMPLE_UNIVERSITIES[0],
  programme: SAMPLE_PROGRAMMES[0],
  regulation: SAMPLE_REGULATIONS[1],
  coverage: "Semester 3 (sample)",
  sourceType: SAMPLE_SOURCE_TYPES[0],
  sourceReference: "https://example.org/sample-source",
  applicability: "Sample statement: applicability as printed in the document.",
};

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-xs font-semibold text-fg-secondary">
      {children}
    </label>
  );
}

export function SubmitWizard() {
  const { state, dispatch } = usePreview();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<NewSubmissionInput>(EMPTY);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const set = (key: keyof NewSubmissionInput) => (value: string) => setData((d) => ({ ...d, [key]: value }));

  const header = (
    <PreviewPageHeader
      title="Submit syllabus"
      description="Illustrates the Syllabus Contributor's submission steps. You choose a placeholder document from a fixed list — no file is selected from your device and nothing is uploaded."
    />
  );

  if (!canSubmit(state.role)) {
    return (
      <>
        {header}
        <p role="note" className="rounded-card border border-accent/30 bg-accent-fill/10 p-3 text-sm text-fg-body">
          Only the Syllabus Contributor uploads and submits syllabus documents. You are viewing as the Super Admin.
          Switch the simulated role above to try the submission steps.
        </p>
      </>
    );
  }

  if (submittedId) {
    return (
      <>
        {header}
        <Card className="flex flex-col gap-3 p-4">
          <h2 className={cn(typography.h3, "text-fg")}>Submitted (simulated): {submittedId}</h2>
          <p className="text-sm text-fg-secondary">
            The sample submission now appears in the submissions list as “Awaiting verification”. Switch to the Super Admin
            role to verify, review and publish it. Nothing has been stored.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin-preview/submissions" className={buttonClasses("secondary", "sm")}>
              View submissions
            </Link>
            <Button
              variant="neutral"
              onClick={() => {
                setSubmittedId(null);
                setData(EMPTY);
                setStep(0);
              }}
            >
              Start another sample submission
            </Button>
          </div>
        </Card>
      </>
    );
  }

  const canContinue =
    (step === 0 && data.documentName !== "") ||
    (step === 1 && data.title.trim() !== "") ||
    step === 2 ||
    step === 3;

  return (
    <>
      {header}

      <ol aria-label="Submission steps" className="flex flex-wrap gap-2">
        {STEPS.map((label, i) => (
          <li
            key={label}
            aria-current={i === step ? "step" : undefined}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold",
              i === step
                ? "border-accent/40 bg-accent-fill/15 text-accent-text"
                : i < step
                  ? "border-line/20 text-fg-secondary"
                  : "border-line/10 text-fg-faint",
            )}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      <Card className="flex flex-col gap-4 p-4">
        {step === 0 && (
          <fieldset className="flex flex-col gap-2">
            <legend className={cn(typography.h3, "text-fg mb-2")}>Choose a placeholder document</legend>
            {SAMPLE_DOCUMENTS.map((doc) => (
              <label
                key={doc}
                className={cn(
                  "flex items-center gap-3 rounded-card border p-3 cursor-pointer",
                  data.documentName === doc ? "border-accent/60 bg-accent-fill/10" : "border-line/10 hover:border-accent/40",
                )}
              >
                <input
                  type="radio"
                  name="sample-document"
                  value={doc}
                  checked={data.documentName === doc}
                  onChange={() => set("documentName")(doc)}
                  className="accent-cyan-400"
                />
                <FileText className="w-5 h-5 text-fg-faint" aria-hidden />
                <span className="text-sm text-fg-body">{doc}</span>
                <span className="ml-auto text-xs text-fg-muted">Placeholder — no file</span>
              </label>
            ))}
          </fieldset>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1 sm:col-span-2">
              <FieldLabel htmlFor="f-title">Document title (as printed) — required</FieldLabel>
              <Input id="f-title" value={data.title} onChange={(e) => set("title")(e.target.value)} placeholder="Sample Syllabus Document" />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-university">University</FieldLabel>
              <Select id="f-university" value={data.university} onChange={(e) => set("university")(e.target.value)} options={[...SAMPLE_UNIVERSITIES]} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-programme">Programme</FieldLabel>
              <Select id="f-programme" value={data.programme} onChange={(e) => set("programme")(e.target.value)} options={[...SAMPLE_PROGRAMMES]} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-regulation">Regulation / scheme</FieldLabel>
              <Select id="f-regulation" value={data.regulation} onChange={(e) => set("regulation")(e.target.value)} options={[...SAMPLE_REGULATIONS]} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-coverage">Coverage (semester / year)</FieldLabel>
              <Input id="f-coverage" value={data.coverage} onChange={(e) => set("coverage")(e.target.value)} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-source-type">Source type</FieldLabel>
              <Select id="f-source-type" value={data.sourceType} onChange={(e) => set("sourceType")(e.target.value)} options={[...SAMPLE_SOURCE_TYPES]} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-source-ref">Source reference (text only, never opened)</FieldLabel>
              <Input id="f-source-ref" value={data.sourceReference} onChange={(e) => set("sourceReference")(e.target.value)} />
            </div>
            <p className="sm:col-span-2 text-xs text-fg-muted">
              In the January release, the Super Admin verifies the document&apos;s official source before academic review.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-1">
            <FieldLabel htmlFor="f-applicability">Applicability (as printed in the document)</FieldLabel>
            <textarea
              id="f-applicability"
              rows={3}
              value={data.applicability}
              onChange={(e) => set("applicability")(e.target.value)}
              className="w-full rounded-card border border-line/20 bg-canvas/80 px-3 py-2 text-sm text-fg outline-none focus:border-accent"
            />
          </div>
        )}

        {step === 4 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {(
              [
                ["Placeholder document", data.documentName],
                ["Title", data.title],
                ["University", data.university],
                ["Programme", data.programme],
                ["Regulation / scheme", data.regulation],
                ["Coverage", data.coverage],
                ["Source type", data.sourceType],
                ["Source reference", data.sourceReference],
                ["Applicability", data.applicability],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex flex-col gap-0.5">
                <dt className={cn(typography.overline, "text-fg-muted")}>{label}</dt>
                <dd className="text-fg-body break-words">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="flex flex-wrap gap-2 border-t border-line/10 pt-3">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button variant="secondary" disabled={!canContinue} onClick={() => setStep((s) => s + 1)}>
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={() => {
                const id = formatSampleId(state.nextNumber);
                dispatch({ type: "submit", input: data });
                setSubmittedId(id);
              }}
            >
              Submit for review (simulated)
            </Button>
          )}
        </div>
      </Card>
    </>
  );
}
