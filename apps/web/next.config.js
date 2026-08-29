/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@enterprise/ui", "@enterprise/sdk"],
};

module.exports = nextConfig;
