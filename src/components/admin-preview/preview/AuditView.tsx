"use client";

import { usePreview } from "@/lib/admin-preview/store";
import { AuditTable } from "../ui/AuditTable";
import { PageHeader } from "../ui/PageHeader";
import { PREVIEW_AUDIT_LABELS } from "./previewLabels";

export function AuditView() {
  const { state } = usePreview();
  return (
    <>
      <PageHeader
        title="Audit history"
        description="Illustrative activity log. Every simulated action adds an entry with the actor, role, action, record, reason and time. Entries are not stored."
      />
      <AuditTable entries={state.audit} caption="Illustrative audit history" auditLabels={PREVIEW_AUDIT_LABELS} />
    </>
  );
}
