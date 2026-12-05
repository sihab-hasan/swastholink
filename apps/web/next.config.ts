import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack must resolve `next` from the pnpm workspace root, not apps/web.
  turbopack: {
    root: "../../",
  },
};

export default nextConfig;
