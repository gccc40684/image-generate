/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    ARK_API_KEY: process.env.ARK_API_KEY,
    REMOVE_BG_API_KEY: process.env.REMOVE_BG_API_KEY,
  },
  experimental: {
    turbo: {},
  },
};

module.exports = nextConfig;