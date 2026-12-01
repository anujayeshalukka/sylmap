import type { Metadata } from "next";
import { PreviewShell } from "@/components/admin-preview/PreviewShell";
import { assertAdminPreview, previewMetadata } from "@/lib/admin-preview/gate";
import { AdminPreviewProvider } from "@/lib/admin-preview/store";
import "./admin-preview.css";

export function generateMetadata(): Metadata {
  return previewMetadata();
}

/**
 * Admin Panel Preview layout. Returns 404 unless SYLMAP_ADMIN_PREVIEW=enabled (separate prototype
 * deployment) or `next dev` — see src/lib/admin-preview/gate.ts. Sample data only; no authentication.
 */
export default function AdminPreviewLayout({ children }: { children: React.ReactNode }) {
  assertAdminPreview();
  return (
    <AdminPreviewProvider>
      <PreviewShell>{children}</PreviewShell>
    </AdminPreviewProvider>
  );
}
