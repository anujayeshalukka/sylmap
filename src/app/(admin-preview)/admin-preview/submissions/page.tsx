import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { SubmissionsView } from "@/components/admin-preview/preview/SubmissionsView";

export function generateMetadata(): Metadata {
  return previewMetadata("Submissions");
}

export default function AdminPreviewSubmissionsPage() {
  return <SubmissionsView />;
}
