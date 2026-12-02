"use client";

import type { Submission } from "@/lib/admin-preview/types";
import { formatTime } from "@/lib/admin-preview/format";
import { cn } from "@/lib/cn";
import { StatusPill, type StatusLabels } from "./StatusPill";

/** Table of submissions; selecting a reference calls `onSelect`. Reusable by the January Admin MVP. */
export function SubmissionTable({
  submissions,
  selectedId,
  onSelect,
  caption,
  emptyMessage = "No submissions in this view.",
  statusLabels,
}: {
  submissions: Submission[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  caption: string;
  emptyMessage?: string;
  /** Optional status wording override. */
  statusLabels?: StatusLabels;
}) {
  if (submissions.length === 0) {
    return <p className="rounded-card border border-line/10 bg-surface-inner/60 p-4 text-sm text-fg-muted">{emptyMessage}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-card border border-line/10">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface-inner/80 text-xs uppercase tracking-wider text-fg-muted">
          <tr>
            <th scope="col" className="px-3 py-2 font-bold">Reference</th>
            <th scope="col" className="px-3 py-2 font-bold">Document</th>
            <th scope="col" className="px-3 py-2 font-bold">University / programme</th>
            <th scope="col" className="px-3 py-2 font-bold">Status</th>
            <th scope="col" className="px-3 py-2 font-bold">Last updated</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((s) => {
            const selected = s.id === selectedId;
            return (
              <tr
                key={s.id}
                className={cn("border-t border-line/10", selected ? "bg-accent-fill/10" : "hover:bg-surface-hover/40")}
              >
                <td className="px-3 py-2 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onSelect(s.id)}
                    aria-pressed={selected}
                    className="font-semibold text-accent-text hover:underline"
                  >
                    {s.id}
                  </button>
                </td>
                <td className="px-3 py-2 text-fg-body">{s.title}</td>
                <td className="px-3 py-2 text-fg-secondary">
                  {s.university}
                  <span className="block text-xs text-fg-muted">{s.programme} · {s.regulation}</span>
                </td>
                <td className="px-3 py-2"><StatusPill status={s.status} labels={statusLabels} /></td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-fg-muted">{formatTime(s.updatedAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
