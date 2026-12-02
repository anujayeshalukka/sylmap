"use client";

import { useState, type ReactNode } from "react";
import { FileText } from "lucide-react";
import { Button, Card, Input, Select } from "@/components/ui";
import type { NewSubmissionInput, ReferenceOptions } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";

const STEPS = ["Document", "Metadata", "Provenance", "Applicability", "Review & submit"] as const;

function emptyInput(options: ReferenceOptions): NewSubmissionInput {
  return {
    documentName: "",
    title: "",
    university: options.universities[0] ?? "",
    programme: options.programmes[0] ?? "",
    regulation: options.regulations[0] ?? "",
    coverage: "",
    sourceType: options.sourceTypes[0] ?? "",
    sourceReference: "",
    applicability: "",
  };
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-xs font-semibold text-fg-secondary">
      {children}
    </label>
  );
}

export interface SubmitWizardProps {
  options: ReferenceOptions;
  /** Called with the completed input; returns the new submission's reference for the confirmation. */
  onSubmit: (input: NewSubmissionInput) => string;
  /** Initial values (e.g. sample text in the preview). */
  defaults?: Partial<NewSubmissionInput>;
  /** Note under the document choices (the preview explains that no file is uploaded). */
  documentNote?: ReactNode;
  submitLabel?: string;
  /** Content shown after submission; receives the reference and a restart callback. */
  renderSubmitted: (reference: string, restart: () => void) => ReactNode;
}

/**
 * Contributor submission steps: document → metadata → provenance → applicability → review.
 * Takes all choices and the submit handler as props (no data access). Reusable by the January Admin MVP;
 * the document step would be replaced by a real file upload there.
 */
export function SubmitWizard({
  options,
  onSubmit,
  defaults,
  documentNote,
  submitLabel = "Submit for review",
  renderSubmitted,
}: SubmitWizardProps) {
  const initial = { ...emptyInput(options), ...defaults };
  const [step, setStep] = useState(0);
  const [data, setData] = useState<NewSubmissionInput>(initial);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const set = (key: keyof NewSubmissionInput) => (value: string) => setData((d) => ({ ...d, [key]: value }));

  if (submittedRef) {
    return (
      <>
        {renderSubmitted(submittedRef, () => {
          setSubmittedRef(null);
          setData(initial);
          setStep(0);
        })}
      </>
    );
  }

  const canContinue =
    (step === 0 && data.documentName !== "") || (step === 1 && data.title.trim() !== "") || step === 2 || step === 3;

  return (
    <>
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
            <legend className={cn(typography.h3, "text-fg mb-2")}>Choose a document</legend>
            {options.documents.map((doc) => (
              <label
                key={doc}
                className={cn(
                  "flex items-center gap-3 rounded-card border p-3 cursor-pointer",
                  data.documentName === doc ? "border-accent/60 bg-accent-fill/10" : "border-line/10 hover:border-accent/40",
                )}
              >
                <input
                  type="radio"
                  name="submission-document"
                  value={doc}
                  checked={data.documentName === doc}
                  onChange={() => set("documentName")(doc)}
                  className="accent-cyan-400"
                />
                <FileText className="w-5 h-5 text-fg-faint" aria-hidden />
                <span className="text-sm text-fg-body">{doc}</span>
              </label>
            ))}
            {documentNote && <p className="text-xs text-fg-muted">{documentNote}</p>}
          </fieldset>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1 sm:col-span-2">
              <FieldLabel htmlFor="f-title">Document title (as printed) — required</FieldLabel>
              <Input id="f-title" value={data.title} onChange={(e) => set("title")(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-university">University</FieldLabel>
              <Select id="f-university" value={data.university} onChange={(e) => set("university")(e.target.value)} options={options.universities} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-programme">Programme</FieldLabel>
              <Select id="f-programme" value={data.programme} onChange={(e) => set("programme")(e.target.value)} options={options.programmes} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-regulation">Regulation / scheme</FieldLabel>
              <Select id="f-regulation" value={data.regulation} onChange={(e) => set("regulation")(e.target.value)} options={options.regulations} />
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
              <Select id="f-source-type" value={data.sourceType} onChange={(e) => set("sourceType")(e.target.value)} options={options.sourceTypes} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel htmlFor="f-source-ref">Source reference</FieldLabel>
              <Input id="f-source-ref" value={data.sourceReference} onChange={(e) => set("sourceReference")(e.target.value)} />
            </div>
            <p className="sm:col-span-2 text-xs text-fg-muted">
              The Super Admin verifies the document&apos;s official source before academic review.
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
                ["Document", data.documentName],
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
            <Button variant="primary" onClick={() => setSubmittedRef(onSubmit(data))}>
              {submitLabel}
            </Button>
          )}
        </div>
      </Card>
    </>
  );
}
