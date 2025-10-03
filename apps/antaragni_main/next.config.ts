import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        port: "",
        pathname: "**", // Allows any path under this hostname
      },
    ],
  },
};

module.exports = nextConfig;


export default nextConfig;
