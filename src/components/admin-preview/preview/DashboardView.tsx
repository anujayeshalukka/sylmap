"use client";

import Link from "next/link";
import { Card, buttonClasses } from "@/components/ui";
import { formatTime } from "@/lib/admin-preview/format";
import { usePreview } from "@/lib/admin-preview/store";
import type { SubmissionStatus } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { PageHeader } from "../ui/PageHeader";
import { StatCards } from "../ui/StatCards";
import { StatusPill } from "../ui/StatusPill";
import { PREVIEW_AUDIT_LABELS, PREVIEW_STATUS_LABELS } from "./previewLabels";

const WAITING_FOR: Record<"super_admin" | "contributor", SubmissionStatus[]> = {
  super_admin: ["submitted", "verified", "approved"],
  contributor: ["returned"],
};

export function DashboardView() {
  const { state } = usePreview();
  const waiting = state.submissions.filter((s) => WAITING_FOR[state.role].includes(s.status));
  const recent = state.audit.slice(0, 5);
  const isAdmin = state.role === "super_admin";

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An illustration of how syllabus submissions and their review status could be summarised. All figures are sample data."
      />

      <StatCards submissions={state.submissions} caption="Sample figures" statusLabels={PREVIEW_STATUS_LABELS} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className={cn(typography.h3, "text-fg")}>
              {isAdmin ? "Waiting for the Super Admin" : "Returned to the Contributor"}
            </h2>
            <Link href={isAdmin ? "/admin-preview/review" : "/admin-preview/submissions"} className={buttonClasses("neutral", "sm")}>
              Open
            </Link>
          </div>
          {waiting.length === 0 ? (
            <p className="text-sm text-fg-muted">Nothing waiting in the sample data.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {waiting.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-fg-body">
                    <span className="font-semibold">{s.id}</span> · {s.title}
                  </span>
                  <StatusPill status={s.status} labels={PREVIEW_STATUS_LABELS} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className={cn(typography.h3, "text-fg")}>Recent activity (illustrative)</h2>
            <Link href="/admin-preview/audit" className={buttonClasses("neutral", "sm")}>
              Audit history
            </Link>
          </div>
          <ul className="flex flex-col gap-2">
            {recent.map((a) => (
              <li key={a.id} className="flex flex-col text-sm">
                <span className="text-fg-body">
                  <span className="font-semibold">{PREVIEW_AUDIT_LABELS[a.action]}</span> · {a.submissionId}
                </span>
                <span className="text-xs text-fg-muted">
                  {a.actor} · {formatTime(a.at)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
