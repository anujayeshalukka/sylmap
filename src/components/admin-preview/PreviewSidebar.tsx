"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminPreviewNavigation } from "@/config/adminPreviewNavigation";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";

export function PreviewSidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin Panel Preview" className={className}>
      <ul className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
        {adminPreviewNavigation.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  typography.nav,
                  "flex items-center gap-2 rounded-control border px-3 py-2 whitespace-nowrap",
                  active
                    ? "bg-accent-fill/15 border-accent/40 text-accent-text"
                    : "border-transparent text-fg-secondary hover:text-fg hover:bg-surface-hover/60",
                )}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
