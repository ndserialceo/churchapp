/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    // Enable server actions for the form-driven checkout flows
    serverActionsExternalFiles: [],
  },
};

// PWA support — the sw.tsx file handles registration
// The service-worker.js file lives in the /public folder.
// Use next-pwa for proper caching headers and build injection.

module.exports = nextConfig;
