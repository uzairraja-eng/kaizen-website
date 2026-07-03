/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  experimental: {
    cpus: 1,
    workerThreads: true
  },
  images: {
    formats: ["image/avif", "image/webp"]
  }
};

export default nextConfig;
