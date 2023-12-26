/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "images.unsplash.com",
      "res.cloudinary.com",
      "pbs.twimg.com",
      "assets.aboutamazon.com",
    ],
  },
};

module.exports = nextConfig;
