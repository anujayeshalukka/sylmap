"use client";

import Link from "next/link";
import { Button, Card, buttonClasses } from "@/components/ui";
import { usePreview } from "@/lib/admin-preview/store";
import { canSubmit, formatSampleId } from "@/lib/admin-preview/workflow";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { PageHeader } from "../ui/PageHeader";
import { SubmitWizard } from "../ui/SubmitWizard";

const SAMPLE_DEFAULTS = {
  coverage: "Semester 3 (sample)",
  sourceReference: "https://example.org/sample-source",
  applicability: "Sample statement: applicability as printed in the document.",
};

/** Connects the reusable SubmitWizard to the simulated store and sample reference options. */
export function SubmitView() {
  const { state, options, dispatch } = usePreview();

  return (
    <>
      <PageHeader
        title="Submit syllabus"
        description="Illustrates the Syllabus Contributor's submission steps. You choose a placeholder document from a fixed list — no file is selected from your device and nothing is uploaded."
      />

      {!canSubmit(state.role) ? (
        <p role="note" className="rounded-card border border-accent/30 bg-accent-fill/10 p-3 text-sm text-fg-body">
          Only the Syllabus Contributor uploads and submits syllabus documents. You are viewing as the Super Admin.
          Switch the simulated role above to try the submission steps.
        </p>
      ) : (
        <SubmitWizard
          options={options}
          defaults={SAMPLE_DEFAULTS}
          documentNote="Placeholder names only — no file exists and nothing is uploaded."
          submitLabel="Submit for review (simulated)"
          onSubmit={(input) => {
            const reference = formatSampleId(state.nextNumber);
            dispatch({ type: "submit", input });
            return reference;
          }}
          renderSubmitted={(reference, restart) => (
            <Card className="flex flex-col gap-3 p-4">
              <h2 className={cn(typography.h3, "text-fg")}>Submitted (simulated): {reference}</h2>
              <p className="text-sm text-fg-secondary">
                The sample submission now appears in the submissions list as “Awaiting verification”. Switch to the
                Super Admin role to verify, review and publish it. Nothing has been stored.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/admin-preview/submissions" className={buttonClasses("secondary", "sm")}>
                  View submissions
                </Link>
                <Button variant="neutral" onClick={restart}>
                  Start another sample submission
                </Button>
              </div>
            </Card>
          )}
        />
      )}
    </>
  );
}
