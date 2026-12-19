/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  // LangChain uses langsmith, which needs Node.js to load it directly (not bundled)
  serverExternalPackages: ["langsmith"],
  partialPrefetching: true,
  experimental: {
    // Only check "instant navigation" on pages that ask for it.
    // Our login-protected pages (/saved, /passport, /chat) wait for Firebase
    // in the browser, so this check can't run on them.
    instantInsights: {
      validationLevel: "manual-warning",
    },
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