import type { Metadata } from "next";
import { previewMetadata } from "@/lib/admin-preview/gate";
import { DashboardView } from "@/components/admin-preview/preview/DashboardView";

export function generateMetadata(): Metadata {
  return previewMetadata("Dashboard");
}

export default function AdminPreviewDashboardPage() {
  return <DashboardView />;
}
