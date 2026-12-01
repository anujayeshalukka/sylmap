import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { RolesView } from "@/components/admin-preview/RolesView";

export function generateMetadata(): Metadata {
  return previewMetadata("Roles");
}

export default function AdminPreviewRolesPage() {
  return <RolesView />;
}
