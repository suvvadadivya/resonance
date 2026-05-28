/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["i.scdn.co", "mosaic.scdn.co"], // Spotify image CDNs
  },
  webpack: (config: { externals: string[] }) => {
    // Phaser requires canvas, exclude from SSR
    config.externals = [...(config.externals || []), "canvas"];
    return config;
  },
};

export default nextConfig;
