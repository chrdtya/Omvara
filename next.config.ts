import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js "N" badge in dev mode
  devIndicators: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Old Indonesian routes → new English routes (keeps existing links working).
  async redirects() {
    return [
      { source: "/tentang", destination: "/about", permanent: true },
      { source: "/layanan", destination: "/services", permanent: true },
      { source: "/layanan/:slug", destination: "/services", permanent: true },
      { source: "/portofolio", destination: "/projects", permanent: true },
      { source: "/portofolio/:slug", destination: "/projects", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/:slug", destination: "/insights", permanent: true },
      { source: "/kontak", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
