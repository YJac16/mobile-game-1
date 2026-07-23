import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  fallbacks: {
    document: "/",
  },
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // next-pwa injects webpack; Next 16 defaults to Turbopack — use webpack for prod builds.
  turbopack: {},
};

export default withPWA(nextConfig);
