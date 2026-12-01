"use client";

import { usePreview } from "@/lib/admin-preview/store";
import type { PreviewRole } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";

const ROLES: Array<{ id: PreviewRole; label: string }> = [
  { id: "super_admin", label: "Super Admin" },
  { id: "contributor", label: "Syllabus Contributor" },
];

/** Switches the simulated viewpoint. There is no authentication in this preview. */
export function RoleSwitcher() {
  const { state, dispatch } = usePreview();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span id="role-switcher-label" className="text-xs font-semibold text-fg-secondary">
        Viewing as (simulated — no authentication):
      </span>
      <div role="radiogroup" aria-labelledby="role-switcher-label" className="inline-flex gap-1 rounded-card border border-line/10 bg-surface-inner/80 p-1">
        {ROLES.map((role) => {
          const active = state.role === role.id;
          return (
            <button
              key={role.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => dispatch({ type: "set-role", role: role.id })}
              className={cn(
                "rounded-control border px-3 py-1 text-xs font-semibold transition-colors",
                active
                  ? "border-accent/40 bg-accent-fill/15 text-accent-text"
                  : "border-transparent text-fg-secondary hover:text-fg hover:bg-surface-hover/60",
              )}
            >
              {role.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
