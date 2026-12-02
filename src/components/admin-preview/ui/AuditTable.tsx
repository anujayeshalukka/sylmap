import type { AuditEntry } from "@/lib/admin-preview/types";
import { formatTime } from "@/lib/admin-preview/format";
import { AUDIT_LABELS, ROLE_LABELS, type AuditLabels } from "./StatusPill";

/** Audit entries table (newest first, as supplied). Reusable by the January Admin MVP. */
export function AuditTable({
  entries,
  caption = "Audit history",
  auditLabels = AUDIT_LABELS,
}: {
  entries: AuditEntry[];
  caption?: string;
  /** Optional wording override. */
  auditLabels?: AuditLabels;
}) {
  return (
    <div className="overflow-x-auto rounded-card border border-line/10">
      <table className="w-full min-w-[720px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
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
          {entries.map((a) => (
            <tr key={a.id} className="border-t border-line/10">
              <td className="px-3 py-2 whitespace-nowrap text-xs text-fg-muted">{formatTime(a.at)}</td>
              <td className="px-3 py-2 text-fg-body">{a.actor}</td>
              <td className="px-3 py-2 text-fg-secondary">{ROLE_LABELS[a.role]}</td>
              <td className="px-3 py-2 text-fg-body">{auditLabels[a.action]}</td>
              <td className="px-3 py-2 whitespace-nowrap text-fg-secondary">{a.submissionId}</td>
              <td className="px-3 py-2 text-xs text-fg-secondary">{a.reason ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
