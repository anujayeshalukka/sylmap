"use client";

import type { SampleSubmission, SubmissionStatus } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";

const GROUPS: Array<{ label: string; statuses: SubmissionStatus[] }> = [
  { label: "Awaiting verification", statuses: ["submitted"] },
  { label: "Awaiting academic review", statuses: ["verified"] },
  { label: "Awaiting publication", statuses: ["approved"] },
  { label: "Published (simulated)", statuses: ["published"] },
  { label: "Returned for correction", statuses: ["returned"] },
  { label: "Rejected or cancelled", statuses: ["rejected", "cancelled"] },
];

/** Sample counts by status, computed from the in-memory sample data. */
export function StatCards({ submissions }: { submissions: SampleSubmission[] }) {
  return (
    <section aria-label="Sample figures" className="flex flex-col gap-2">
      <p className={cn(typography.overline, "text-warning")}>Sample figures</p>
      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
        {GROUPS.map((group) => {
          const count = submissions.filter((s) => group.statuses.includes(s.status)).length;
          return (
            <li key={group.label} className="rounded-card border border-line/10 bg-surface-inner/80 p-3">
              <p className="text-2xl font-bold text-fg">{count}</p>
              <p className="text-xs text-fg-secondary">{group.label}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
