import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/cn";

/** Persistent notice shown on every Admin Panel Preview page. */
export function PreviewBanner({ className }: { className?: string }) {
  return (
    <div
      role="note"
      aria-label="Admin Panel Preview notice"
      className={cn(
        "flex items-start gap-2.5 rounded-card border border-warning/40 bg-warning-fill/10 px-3 py-2.5",
        className,
      )}
    >
      <FlaskConical className="w-4 h-4 shrink-0 mt-0.5 text-warning" aria-hidden />
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-bold text-warning">Admin Panel Preview — Development in Progress</p>
        <p className="text-xs text-fg-secondary leading-relaxed">
          Sample data only. No login, database, file upload or publishing. Nothing you do here is saved.
        </p>
      </div>
    </div>
  );
}
