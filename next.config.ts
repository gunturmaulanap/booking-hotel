import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "jrlaui9t9p6fw3sd.public.blob.vercel-storage.com",
        
      },
    ],
  },
};

export default nextConfig;
