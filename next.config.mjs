/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  experimental: {
    webpackMemoryOptimizations: true,
    workerThreads: false,
    cpus: 1,
    optimizePackageImports: ["react-icons"],
  },
  images: {
    unoptimized: true,
    formats: ["image/webp"],
  },
};

export default nextConfig;
