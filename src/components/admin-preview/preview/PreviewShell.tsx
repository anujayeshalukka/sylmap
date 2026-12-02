"use client";

import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { adminPreviewNavigation } from "@/config/adminPreviewNavigation";
import { usePreview } from "@/lib/admin-preview/store";
import { AdminFrame } from "../ui/AdminFrame";
import { AdminNav } from "../ui/AdminNav";
import { PreviewBanner } from "./PreviewBanner";
import { RoleSwitcher } from "./RoleSwitcher";

/** Preview wiring for the reusable AdminFrame: banner, simulated role switcher and reset control. */
export function PreviewShell({ children }: { children: ReactNode }) {
  const { state, dispatch } = usePreview();
  return (
    <div data-admin-preview-root>
      <AdminFrame
        title="SYLMAP Admin Panel Preview"
        badge={
          <Badge variant="warning" size="md">
            Development in progress
          </Badge>
        }
        headerActions={
          <Button
            variant="neutral"
            size="sm"
            leadingIcon={<RotateCcw className="w-3.5 h-3.5" aria-hidden />}
            onClick={() => dispatch({ type: "reset" })}
          >
            Reset sample data
          </Button>
        }
        notice={<PreviewBanner />}
        toolbar={<RoleSwitcher role={state.role} onChange={(role) => dispatch({ type: "set-role", role })} />}
        nav={<AdminNav items={adminPreviewNavigation} label="Admin Panel Preview" />}
      >
        {children}
      </AdminFrame>
    </div>
  );
}
