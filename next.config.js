/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old Maya Forge pages are not part of abdullahgraphics.pro.
  async redirects() {
    return ['/amazon', '/portfolio'].map((source) => ({ source, destination: '/#range', permanent: false }));
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};
module.exports = nextConfig;
