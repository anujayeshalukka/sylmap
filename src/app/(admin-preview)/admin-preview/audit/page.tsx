import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { AuditView } from "@/components/admin-preview/preview/AuditView";

export function generateMetadata(): Metadata {
  return previewMetadata("Audit history");
}

export default function AdminPreviewAuditPage() {
  return <AuditView />;
}
