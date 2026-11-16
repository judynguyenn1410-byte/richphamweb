import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old Wix blog addresses → the new blog (keeps old links and search results working).
  async redirects() {
    return [
      { source: '/blog-general', destination: '/blog', permanent: true },
      { source: '/blog-general/categories/:cat', destination: '/blog?category=:cat', permanent: true },
    ]
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
