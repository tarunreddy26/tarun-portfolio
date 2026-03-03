/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode to catch subtle bugs early
  reactStrictMode: true,

  // Image optimization — prefer WebP format for smaller file sizes
  images: {
    formats: ["image/webp"],
    // All images are local in /public, no remote domains needed
  },

  // Remove the x-powered-by header for cleaner HTTP responses
  poweredByHeader: false,
};

export default nextConfig;
