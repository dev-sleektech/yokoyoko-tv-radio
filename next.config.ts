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
  // The bare domain always sends visitors to the canonical www host (SITE_URL),
  // as Vercel's domain settings used to do before the move to Cloudflare.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "yokoyoko.tv" }],
        destination: "https://www.yokoyoko.tv/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    resolveAlias: {
      // @vercel/blob pulls in the full `undici` HTTP client on the server, and
      // undici compiles WebAssembly at runtime, which Cloudflare Workers forbid
      // ("Wasm code generation disallowed by embedder"). The package ships its
      // own fetch-based shim for exactly this; nothing else here imports undici.
      undici: "./node_modules/@vercel/blob/dist/undici-browser.js",
    },
  },
};

export default nextConfig;
