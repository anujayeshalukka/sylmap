"use client";

import type { AdminRole } from "@/lib/admin-preview/types";
import { cn } from "@/lib/cn";
import { ROLE_LABELS } from "../ui/StatusPill";

const ROLES: AdminRole[] = ["super_admin", "contributor"];

/**
 * Switches the simulated viewpoint (prototype only). There is no authentication in the preview; in the
 * January MVP the role comes from the signed-in account and this control does not exist.
 */
export function RoleSwitcher({ role, onChange }: { role: AdminRole; onChange: (role: AdminRole) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span id="role-switcher-label" className="text-xs font-semibold text-fg-secondary">
        Viewing as (simulated — no authentication):
      </span>
      <div role="radiogroup" aria-labelledby="role-switcher-label" className="inline-flex gap-1 rounded-card border border-line/10 bg-surface-inner/80 p-1">
        {ROLES.map((id) => {
          const active = role === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(id)}
              className={cn(
                "rounded-control border px-3 py-1 text-xs font-semibold transition-colors",
                active
                  ? "border-accent/40 bg-accent-fill/15 text-accent-text"
                  : "border-transparent text-fg-secondary hover:text-fg hover:bg-surface-hover/60",
              )}
            >
              {ROLE_LABELS[id]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
