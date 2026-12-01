"use client";

import { usePreview } from "@/lib/admin-preview/store";
import { formatTime } from "@/lib/admin-preview/workflow";
import { PreviewPageHeader } from "./PreviewPageHeader";
import { AUDIT_LABELS } from "./StatusPill";

const ROLE_LABELS = { super_admin: "Super Admin", contributor: "Syllabus Contributor" } as const;

/** Illustrative audit history, newest first. New entries appear as actions are simulated. */
export function AuditTable() {
  const { state } = usePreview();
  return (
    <>
      <PreviewPageHeader
        title="Audit history"
        description="Illustrative activity log. Every simulated action adds an entry with the actor, role, action, record, reason and time. Entries are not stored."
      />
      <div className="overflow-x-auto rounded-card border border-line/10">
        <table className="w-full min-w-[720px] text-left text-sm">
          <caption className="sr-only">Illustrative audit history</caption>
          <thead className="bg-surface-inner/80 text-xs uppercase tracking-wider text-fg-muted">
            <tr>
              <th scope="col" className="px-3 py-2 font-bold">Time</th>
              <th scope="col" className="px-3 py-2 font-bold">Actor</th>
              <th scope="col" className="px-3 py-2 font-bold">Role</th>
              <th scope="col" className="px-3 py-2 font-bold">Action</th>
              <th scope="col" className="px-3 py-2 font-bold">Record</th>
              <th scope="col" className="px-3 py-2 font-bold">Reason</th>
            </tr>
          </thead>
          <tbody>
            {state.audit.map((a) => (
              <tr key={a.id} className="border-t border-line/10">
                <td className="px-3 py-2 whitespace-nowrap text-xs text-fg-muted">{formatTime(a.at)}</td>
                <td className="px-3 py-2 text-fg-body">{a.actor}</td>
                <td className="px-3 py-2 text-fg-secondary">{ROLE_LABELS[a.role]}</td>
                <td className="px-3 py-2 text-fg-body">{AUDIT_LABELS[a.action]}</td>
                <td className="px-3 py-2 whitespace-nowrap text-fg-secondary">{a.submissionId}</td>
                <td className="px-3 py-2 text-xs text-fg-secondary">{a.reason ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
