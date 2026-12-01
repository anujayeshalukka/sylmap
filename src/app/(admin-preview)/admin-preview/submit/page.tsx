import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { SubmitWizard } from "@/components/admin-preview/SubmitWizard";

export function generateMetadata(): Metadata {
  return previewMetadata("Submit syllabus");
}

export default function AdminPreviewSubmitPage() {
  return <SubmitWizard />;
}
