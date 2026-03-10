/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Enable static export for shared hosting
  trailingSlash: true, // Add trailing slash for better Apache compatibility
  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  // Remove rewrites for static export (handle via .htaccess instead)
}

module.exports = nextConfig
