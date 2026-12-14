import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones load the dev server through an ngrok tunnel. Free ngrok
  // hostnames change on every restart, so allow any of them.
  allowedDevOrigins: ["*.ngrok-free.app"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
