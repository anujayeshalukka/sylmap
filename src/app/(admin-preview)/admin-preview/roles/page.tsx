import type { Metadata } from "next";
import { PageHeader } from "@/components/admin-preview/ui/PageHeader";
import { RolesOverview } from "@/components/admin-preview/ui/RolesOverview";
import { previewMetadata } from "@/lib/admin-preview/gate";

export function generateMetadata(): Metadata {
  return previewMetadata("Roles");
}

export default function AdminPreviewRolesPage() {
  return (
    <>
      <PageHeader
        title="Roles"
        description="The two roles planned for the January release, shown for illustration. This preview has no accounts, no login and no two-factor sign-in."
      />
      <RolesOverview />
    </>
  );
}
