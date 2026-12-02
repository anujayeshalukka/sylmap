"use client";

import { useState } from "react";
import { Tabs, tabPanelProps } from "@/components/ui";
import { usePreview } from "@/lib/admin-preview/store";
import type { SubmissionStatus } from "@/lib/admin-preview/types";
import { PageHeader } from "../ui/PageHeader";
import { SubmissionTable } from "../ui/SubmissionTable";
import { ConnectedSubmissionDetail } from "./ConnectedSubmissionDetail";
import { PREVIEW_STATUS_LABELS } from "./previewLabels";

const STAGES: Array<{ id: string; label: string; status: SubmissionStatus; help: string }> = [
  {
    id: "verification",
    label: "1. Verification",
    status: "submitted",
    help: "Confirm the document's authenticity and official source (provenance). Verify, return for correction, or reject.",
  },
  {
    id: "review",
    label: "2. Academic review",
    status: "verified",
    help: "Review the verified document's academic content and metadata. Approve, return for correction, or reject.",
  },
  {
    id: "publication",
    label: "3. Publication",
    status: "approved",
    help: "Explicitly publish an approved document. Publishing is a separate, recorded action. There is no unpublish.",
  },
];

const TABS_ID = "review-stages";

export function ReviewView() {
  const { state } = usePreview();
  const [stage, setStage] = useState(STAGES[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const current = STAGES.find((s) => s.id === stage) ?? STAGES[0];
  const rows = state.submissions.filter((s) => s.status === current.status);
  // Keep the selected record open after an action moves it to the next stage, so the confirmation stays visible.
  const selected = state.submissions.find((s) => s.id === selectedId) ?? null;

  return (
    <>
      <PageHeader
        title="Review & publish"
        description="Illustrates the Super Admin's separate steps: provenance verification, academic review and explicit publication. Each step is recorded separately in the audit history."
      />

      {state.role !== "super_admin" && (
        <p role="note" className="rounded-card border border-accent/30 bg-accent-fill/10 p-3 text-sm text-fg-body">
          Only the Super Admin can verify, review, approve and publish. You are viewing as the Syllabus Contributor, so no
          actions are offered here. Switch the simulated role above to see the Super Admin workflow.
        </p>
      )}

      <Tabs
        id={TABS_ID}
        label="Review stages"
        value={stage}
        onChange={(id) => {
          setStage(id);
          setSelectedId(null);
        }}
        items={STAGES.map((s) => ({
          id: s.id,
          label: `${s.label} (${state.submissions.filter((x) => x.status === s.status).length})`,
        }))}
      />

      <div {...tabPanelProps(TABS_ID, current.id)} className="flex flex-col gap-4">
        <p className="text-sm text-fg-secondary">{current.help}</p>
        <SubmissionTable
          submissions={rows}
          selectedId={selectedId}
          onSelect={setSelectedId}
          caption={`${current.label} queue`}
          emptyMessage="No sample submissions at this stage."
          statusLabels={PREVIEW_STATUS_LABELS}
        />
        {selected && <ConnectedSubmissionDetail submission={selected} />}
      </div>
    </>
  );
}
