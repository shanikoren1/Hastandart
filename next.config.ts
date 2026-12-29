import type { NextConfig } from "next";

// The site is plain static HTML in /public (home.html and the legal pages).
// These rewrites serve it at clean URLs; /api/survey stays a Next.js route.
const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        { source: "/privacy", destination: "/privacy.html" },
        { source: "/terms", destination: "/terms.html" },
        { source: "/accessibility", destination: "/accessibility.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
