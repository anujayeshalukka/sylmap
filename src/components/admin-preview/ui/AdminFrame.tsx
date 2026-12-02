import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { layout, typography } from "@/styles/tokens";

export interface AdminFrameProps {
  title: string;
  /** Small marker next to the title, e.g. an environment badge. */
  badge?: ReactNode;
  /** Right side of the title bar, e.g. a user menu or a reset control. */
  headerActions?: ReactNode;
  /** Full-width notice under the title bar. */
  notice?: ReactNode;
  /** Row between the notice and the content, e.g. filters or a role indicator. */
  toolbar?: ReactNode;
  /** Side navigation. */
  nav: ReactNode;
  children: ReactNode;
}

/**
 * Admin page frame: title bar, optional notice and toolbar, side navigation and content.
 * Presentational only (no data, no state) — reusable by the January Admin MVP.
 */
export function AdminFrame({ title, badge, headerActions, notice, toolbar, nav, children }: AdminFrameProps) {
  return (
    <div data-admin-frame className="min-h-full bg-canvas text-fg">
      <header className="border-b border-line/10 bg-surface-panel/95">
        <div className={cn(layout.shell, "flex flex-wrap items-center justify-between gap-3 py-3")}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn(typography.labelLg, "text-fg")}>{title}</span>
            {badge}
          </div>
          {headerActions}
        </div>
      </header>

      <div className={cn(layout.shell, "flex flex-col gap-4 pt-4 pb-10")}>
        {notice}
        {toolbar}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          <div className="md:w-56 md:shrink-0">{nav}</div>
          <main className="flex-1 min-w-0 flex flex-col gap-4">{children}</main>
        </div>
      </div>
    </div>
  );
}
