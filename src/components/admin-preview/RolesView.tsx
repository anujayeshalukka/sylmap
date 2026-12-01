import { Check, Minus } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";
import { PreviewPageHeader } from "./PreviewPageHeader";

const MATRIX: Array<{ permission: string; superAdmin: boolean; contributor: boolean }> = [
  { permission: "Upload syllabus PDF and enter metadata", superAdmin: false, contributor: true },
  { permission: "Submit for review", superAdmin: false, contributor: true },
  { permission: "Cancel own submission (before verification)", superAdmin: false, contributor: true },
  { permission: "Correct and resubmit a returned submission", superAdmin: false, contributor: true },
  { permission: "Verify authenticity and provenance", superAdmin: true, contributor: false },
  { permission: "Academic review: approve, return or reject", superAdmin: true, contributor: false },
  { permission: "Explicitly publish an approved syllabus", superAdmin: true, contributor: false },
  { permission: "View activity and audit history", superAdmin: true, contributor: true },
];

function Mark({ allowed, label }: { allowed: boolean; label: string }) {
  return allowed ? (
    <Check className="w-4 h-4 text-success-soft" aria-label={`${label}: allowed`} />
  ) : (
    <Minus className="w-4 h-4 text-fg-faint" aria-label={`${label}: not allowed`} />
  );
}

/** Static overview of the two approved roles. */
export function RolesView() {
  return (
    <>
      <PreviewPageHeader
        title="Roles"
        description="The two roles planned for the January release, shown for illustration. This preview has no accounts and no login."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="flex flex-col gap-2 p-4">
          <h2 className={cn(typography.h3, "text-fg")}>Super Admin</h2>
          <ul className="list-disc pl-5 text-sm text-fg-body flex flex-col gap-1">
            <li>Held by the client. One individual account; credentials are never shared.</li>
            <li>Verifies provenance, conducts academic review, approves, returns or rejects, and explicitly publishes.</li>
            <li>Verification, approval and publication are recorded as separate actions.</li>
            <li>Two-factor sign-in will be mandatory in the January release (not part of this preview).</li>
          </ul>
        </Card>
        <Card className="flex flex-col gap-2 p-4">
          <h2 className={cn(typography.h3, "text-fg")}>Syllabus Contributor</h2>
          <ul className="list-disc pl-5 text-sm text-fg-body flex flex-col gap-1">
            <li>One individual account, created only on the Super Admin&apos;s written request.</li>
            <li>Uploads syllabus documents, enters metadata and submits them for review.</li>
            <li>Cannot verify, approve or publish.</li>
          </ul>
        </Card>
      </div>

      <div className="overflow-x-auto rounded-card border border-line/10">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Role permissions</caption>
          <thead className="bg-surface-inner/80 text-xs uppercase tracking-wider text-fg-muted">
            <tr>
              <th scope="col" className="px-3 py-2 font-bold">Permission</th>
              <th scope="col" className="px-3 py-2 font-bold">Super Admin</th>
              <th scope="col" className="px-3 py-2 font-bold">Syllabus Contributor</th>
            </tr>
          </thead>
          <tbody>
            {MATRIX.map((row) => (
              <tr key={row.permission} className="border-t border-line/10">
                <td className="px-3 py-2 text-fg-body">{row.permission}</td>
                <td className="px-3 py-2"><Mark allowed={row.superAdmin} label="Super Admin" /></td>
                <td className="px-3 py-2"><Mark allowed={row.contributor} label="Syllabus Contributor" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-fg-muted">
        MAHAT has technical and deployment access only, with no academic or publishing authority. Published records
        cannot be unpublished; corrections use replacement submissions.
      </p>
    </>
  );
}
