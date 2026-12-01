import { ClipboardCheck, FileUp, LayoutDashboard, ListChecks, ScrollText, Users, type LucideIcon } from "lucide-react";

export interface AdminPreviewNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Navigation for the Admin Panel Preview (sample data only). */
export const adminPreviewNavigation: AdminPreviewNavItem[] = [
  { label: "Dashboard", href: "/admin-preview", icon: LayoutDashboard },
  { label: "Submissions", href: "/admin-preview/submissions", icon: ListChecks },
  { label: "Submit syllabus", href: "/admin-preview/submit", icon: FileUp },
  { label: "Review & publish", href: "/admin-preview/review", icon: ClipboardCheck },
  { label: "Roles", href: "/admin-preview/roles", icon: Users },
  { label: "Audit history", href: "/admin-preview/audit", icon: ScrollText },
];
