import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { AuditTable } from "@/components/admin-preview/AuditTable";

export function generateMetadata(): Metadata {
  return previewMetadata("Audit history");
}

export default function AdminPreviewAuditPage() {
  return <AuditTable />;
}
