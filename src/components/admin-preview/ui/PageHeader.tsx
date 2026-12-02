import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { typography } from "@/styles/tokens";

/** Page title, description and optional actions. Reusable by the January Admin MVP. */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex flex-col gap-1">
        <h1 className={cn(typography.h2, "text-fg")}>{title}</h1>
        {description && <p className={cn(typography.body, "text-fg-secondary max-w-3xl")}>{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
