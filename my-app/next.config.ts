import type { NextConfig } from "next";

// triplecad.sanjaybuilds.com shows the static page in public/triplecad.
// Every other address keeps showing the portfolio.
const triplecad = [
  { type: "host" as const, value: "triplecad.sanjaybuilds.com" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: triplecad, destination: "/triplecad/index.html" },
        {
          source: "/img/:path*",
          has: triplecad,
          destination: "/triplecad/img/:path*",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
