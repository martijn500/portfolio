import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Dutch is served on "/" without a redirect; the old /nl address points there
  async rewrites() {
    return [{ source: "/", destination: "/nl" }];
  },
  async redirects() {
    return [{ source: "/nl", destination: "/", permanent: true }];
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-slot",
    ],
    optimizeCss: true,
    inlineCss: true,
  },
};

export default withBundleAnalyzer(nextConfig);
