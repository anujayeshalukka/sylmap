import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { SubmitView } from "@/components/admin-preview/preview/SubmitView";

export function generateMetadata(): Metadata {
  return previewMetadata("Submit syllabus");
}

export default function AdminPreviewSubmitPage() {
  return <SubmitView />;
}
