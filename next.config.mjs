/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: false
  },
  images: {
    domains: ["images.unsplash.com", "avatars.githubusercontent.com"]
  }
};

export default nextConfig;
