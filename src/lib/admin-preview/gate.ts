import type { Metadata } from "next";
import { notFound } from "next/navigation";

/**
 * Visibility gate for the Admin Panel Preview. This is NOT access control and authenticates nobody.
 *
 * The preview renders only when the deployment sets SYLMAP_ADMIN_PREVIEW=enabled (the separate prototype
 * Vercel project) or under `next dev`. Every other build returns 404 for /admin-preview.
 */
export function isAdminPreviewEnabled(): boolean {
  return process.env.SYLMAP_ADMIN_PREVIEW === "enabled" || process.env.NODE_ENV === "development";
}

/** Call at the top of the preview layout. Throws Next.js's 404 when the preview is not enabled. */
export function assertAdminPreview(): void {
  if (!isAdminPreviewEnabled()) {
    notFound();
  }
}

const TITLE = "SYLMAP Admin Panel Preview — Development in Progress";
const DESCRIPTION = "Interactive preview using sample data only. No login, database, file upload or publishing.";
const NOINDEX: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: { index: false, follow: false },
};

/**
 * Metadata for preview layouts and pages. Always noindex. Titles and descriptions are added only when the
 * preview is enabled, so the 404 served elsewhere does not reveal that a preview exists.
 */
export function previewMetadata(pageTitle?: string): Metadata {
  if (!isAdminPreviewEnabled()) return { robots: NOINDEX };
  const title = pageTitle ? `${pageTitle} · ${TITLE}` : TITLE;
  return {
    title,
    description: DESCRIPTION,
    robots: NOINDEX,
    openGraph: { title, description: DESCRIPTION, images: [] },
    twitter: { card: "summary", title, description: DESCRIPTION, images: [] },
  };
}
