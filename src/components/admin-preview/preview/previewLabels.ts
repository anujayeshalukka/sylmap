import { AUDIT_LABELS, STATUS_LABELS, type AuditLabels, type StatusLabels } from "../ui/StatusPill";

/** Preview wording: publication is always marked as simulated so nothing looks operational (prototype only). */
export const PREVIEW_STATUS_LABELS: StatusLabels = { ...STATUS_LABELS, published: "Published (simulated)" };
export const PREVIEW_AUDIT_LABELS: AuditLabels = { ...AUDIT_LABELS, published: "Published (simulated)" };
