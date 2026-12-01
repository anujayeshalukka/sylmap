"use client";

import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { usePreview } from "@/lib/admin-preview/store";
import { cn } from "@/lib/cn";
import { layout, typography } from "@/styles/tokens";
import { PreviewBanner } from "./PreviewBanner";
import { PreviewSidebar } from "./PreviewSidebar";
import { RoleSwitcher } from "./RoleSwitcher";

/** Frame for every Admin Panel Preview page: title bar, persistent banner, role switcher, navigation. */
export function PreviewShell({ children }: { children: ReactNode }) {
  const { dispatch } = usePreview();
  return (
    <div data-admin-preview-root className="min-h-full bg-canvas text-fg">
      <header className="border-b border-line/10 bg-surface-panel/95">
        <div className={cn(layout.shell, "flex flex-wrap items-center justify-between gap-3 py-3")}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn(typography.labelLg, "text-fg")}>SYLMAP Admin Panel Preview</span>
            <Badge variant="warning" size="md">
              Development in progress
            </Badge>
          </div>
          <Button
            variant="neutral"
            size="sm"
            leadingIcon={<RotateCcw className="w-3.5 h-3.5" aria-hidden />}
            onClick={() => dispatch({ type: "reset" })}
          >
            Reset sample data
          </Button>
        </div>
      </header>

      <div className={cn(layout.shell, "flex flex-col gap-4 pt-4 pb-10")}>
        <PreviewBanner />
        <RoleSwitcher />
        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          <PreviewSidebar className="md:w-56 md:shrink-0" />
          <main className="flex-1 min-w-0 flex flex-col gap-4">{children}</main>
        </div>
      </div>
    </div>
  );
}
