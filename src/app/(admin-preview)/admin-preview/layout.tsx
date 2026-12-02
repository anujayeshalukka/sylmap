import type { Metadata } from "next";
import { PreviewShell } from "@/components/admin-preview/preview/PreviewShell";
import { assertAdminPreview, previewMetadata } from "@/lib/admin-preview/gate";
import { SAMPLE_OPTIONS, createInitialState } from "@/lib/admin-preview/sampleData";
import { AdminPreviewProvider } from "@/lib/admin-preview/store";
import "./admin-preview.css";

export function generateMetadata(): Metadata {
  return previewMetadata();
}

/**
 * Admin Panel Preview layout. Returns 404 unless SYLMAP_ADMIN_PREVIEW=enabled (separate prototype
 * deployment) or `next dev` — see src/lib/admin-preview/gate.ts. Sample data only; no authentication.
 *
 * This is the only place the sample data is plugged in: swapping the provider's data source is all that is
 * needed to drive the same UI from another source.
 */
export default function AdminPreviewLayout({ children }: { children: React.ReactNode }) {
  assertAdminPreview();
  return (
    <AdminPreviewProvider initialState={createInitialState()} options={SAMPLE_OPTIONS}>
      <PreviewShell>{children}</PreviewShell>
    </AdminPreviewProvider>
  );
}
