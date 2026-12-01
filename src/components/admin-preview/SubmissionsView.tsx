"use client";

import { useState } from "react";
import { Select } from "@/components/ui";
import { usePreview } from "@/lib/admin-preview/store";
import type { SubmissionStatus } from "@/lib/admin-preview/types";
import { PreviewPageHeader } from "./PreviewPageHeader";
import { STATUS_LABELS } from "./StatusPill";
import { SubmissionDetail } from "./SubmissionDetail";
import { SubmissionTable } from "./SubmissionTable";

const FILTERS: Array<{ value: SubmissionStatus | "all"; label: string }> = [
  { value: "all", label: "All statuses" },
  ...(Object.keys(STATUS_LABELS) as SubmissionStatus[]).map((s) => ({ value: s, label: STATUS_LABELS[s] })),
];

export function SubmissionsView() {
  const { state } = usePreview();
  const [filter, setFilter] = useState<SubmissionStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const rows = state.submissions.filter((s) => filter === "all" || s.status === filter);
  const selected = state.submissions.find((s) => s.id === selectedId) ?? null;

  return (
    <>
      <PreviewPageHeader
        title="Syllabus submissions"
        description="Sample submissions with illustrative metadata. Select a reference to see its details, history and the actions available to the current simulated role."
        actions={
          <label className="flex items-center gap-2 text-xs font-semibold text-fg-secondary">
            Status
            <Select
              aria-label="Filter by status"
              value={filter}
              onChange={(e) => setFilter(e.target.value as SubmissionStatus | "all")}
              options={FILTERS}
            />
          </label>
        }
      />
      <SubmissionTable submissions={rows} selectedId={selectedId} onSelect={setSelectedId} caption="Sample syllabus submissions" />
      {selected ? (
        <SubmissionDetail submission={selected} />
      ) : (
        <p className="text-sm text-fg-muted">Select a reference above to view its details.</p>
      )}
    </>
  );
}
