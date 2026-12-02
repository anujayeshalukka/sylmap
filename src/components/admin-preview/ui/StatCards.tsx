import type { ReactNode } from "react";
import type { Submission, SubmissionStatus } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { STATUS_LABELS, type StatusLabels } from "./StatusPill";

const GROUPS: Array<{ label?: string; statuses: SubmissionStatus[] }> = [
  { statuses: ["submitted"] },
  { statuses: ["verified"] },
  { label: "Awaiting publication", statuses: ["approved"] },
  { statuses: ["published"] },
  { statuses: ["returned"] },
  { label: "Rejected or cancelled", statuses: ["rejected", "cancelled"] },
];

/** Counts of submissions by status. Reusable: pass any submission list (or adapt to server-side counts). */
export function StatCards({
  submissions,
  caption,
  statusLabels = STATUS_LABELS,
}: {
  submissions: Submission[];
  caption?: ReactNode;
  /** Optional status wording override. */
  statusLabels?: StatusLabels;
}) {
  return (
    <section aria-label="Submission counts" className="flex flex-col gap-2">
      {caption && <p className={cn(typography.overline, "text-warning")}>{caption}</p>}
      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
        {GROUPS.map((group) => {
          const label = group.label ?? statusLabels[group.statuses[0]];
          const count = submissions.filter((s) => group.statuses.includes(s.status)).length;
          return (
            <li key={label} className="rounded-card border border-line/10 bg-surface-inner/80 p-3">
              <p className="text-2xl font-bold text-fg">{count}</p>
              <p className="text-xs text-fg-secondary">{label}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
