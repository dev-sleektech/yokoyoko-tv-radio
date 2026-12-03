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
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Browsers only ever use https for this site (Cloudflare also
          // redirects http). No preload: that is hard to undo.
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Clickjacking: nobody else may frame the site (admin included).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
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
