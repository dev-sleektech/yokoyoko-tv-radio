import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Wide open: imageUrl/coverImageUrl/audioUrl-adjacent cover art come from
    // admin-only forms (Blob uploads normally, but the manual URL fallback
    // accepts any host) — only authenticated admins can set these, so an
    // allowlist isn't protecting public input here, and scoping it to Blob's
    // host alone made next/image throw and crash the page whenever an admin
    // pasted an external URL instead of uploading.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
