/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    'ais-dev-bmcmmrjrzd6efckcfe235x-842665517641.asia-northeast1.run.app',
    'ais-pre-bmcmmrjrzd6efckcfe235x-842665517641.asia-northeast1.run.app',
    '**.run.app',
    '**.googleusercontent.com',
    '**.google.com',
    '127.0.0.1',
    '0.0.0.0',
  ],
  output: 'standalone',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
