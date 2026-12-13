import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The product detail pages were retired: each app's own site is the page now.
  async redirects() {
    return [
      { source: "/products/pathranger", destination: "https://pathranger.nxtbrn.com", permanent: true },
      { source: "/products/pacewars", destination: "https://pacewars.app", permanent: true },
    ];
  },
};

export default nextConfig;
