"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Side navigation; marks the item matching the current path. Reusable by the January Admin MVP. */
export function AdminNav({ items, label }: { items: AdminNavItem[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label}>
      <ul className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
        {items.map((item) => {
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
