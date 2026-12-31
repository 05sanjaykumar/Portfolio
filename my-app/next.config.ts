import type { NextConfig } from "next";

// spirecad.sanjaybuilds.com shows the static page in public/spirecad.
// Every other address keeps showing the portfolio.
const spirecad = [
  { type: "host" as const, value: "spirecad.sanjaybuilds.com" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: spirecad, destination: "/spirecad/index.html" },
        {
          source: "/img/:path*",
          has: spirecad,
          destination: "/spirecad/img/:path*",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
