/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "humanavatar-live.s3.amazonaws.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "assets.aboutamazon.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "cdn.pixabay.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "sainterviewbucket.s3.ap-south-1.amazonaws.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "sainterview.in",
        pathname: "**",
      },
    ],
  },
};

module.exports = nextConfig;
// com;
