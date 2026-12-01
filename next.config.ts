import type { NextConfig } from "next";

/**
 * Admin Panel Preview deployment mode (prototype branch only). Set SYLMAP_ADMIN_PREVIEW=enabled on the
 * separate prototype Vercel project. In that mode every non-preview page redirects to /admin-preview, so the
 * public site is never served from the prototype address, and every response is marked noindex.
 * Without the variable, the configuration is unchanged.
 */
const adminPreviewMode = process.env.SYLMAP_ADMIN_PREVIEW === "enabled";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90, 95],
  },
  ...(adminPreviewMode && {
    async redirects() {
      return [
        { source: "/", destination: "/admin-preview", permanent: false },
        {
          // Everything except the preview itself, Next.js internals and the favicon.
          source: "/:path((?!admin-preview(?:/|$)|_next/|favicon\\.png$).+)",
          destination: "/admin-preview",
          permanent: false,
        },
      ];
    },
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
        },
      ];
    },
  }),
};

export default nextConfig;
