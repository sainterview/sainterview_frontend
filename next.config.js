/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
      domains: ['images.unsplash.com', 'res.cloudinary.com', 'anklesaria.com'],
    },
    webpack: (config, { isServer }) => {
      // Add rule for handling MP4 files
      config.module.rules.push({
        test: /\.(mp4|webm)$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              publicPath: '/_next',
              outputPath: 'static/videos/', // Output path for the processed MP4 files
              name: '[name].[ext]',
              esModule: false,
            },
          },
        ],
      });
  
      return config;
    },
  };
  
  module.exports = nextConfig;
  