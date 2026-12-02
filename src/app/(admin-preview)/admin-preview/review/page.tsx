import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { ReviewView } from "@/components/admin-preview/preview/ReviewView";

export function generateMetadata(): Metadata {
  return previewMetadata("Review & publish");
}

export default function AdminPreviewReviewPage() {
  return <ReviewView />;
}
