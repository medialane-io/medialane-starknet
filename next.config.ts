import { resolve } from "node:path";
import type { NextConfig } from "next";
import { securityHeaders } from "@medialane/ui/utils/security-headers";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@medialane/ui"],
  },
  serverExternalPackages: ["@cartridge/connector", "@cartridge/controller"],
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    // Next caches which file each @medialane/ui export lives in and never rechecks it,
    // so the build cache has to be tied to the installed version.
    config.cache.buildDependencies.medialaneUi = [resolve("node_modules/@medialane/ui/package.json")];
    return config;
  },
  async redirects() {
    return [
      { source: "/creators", destination: "/accounts", permanent: true },
      { source: "/asset/:contract(0x[0-9a-fA-F]+)/:tokenId", destination: "/asset/starknet/:contract/:tokenId", permanent: true },
      { source: "/collections/:contract(0x[0-9a-fA-F]+)",    destination: "/collections/starknet/:contract",    permanent: true },
      { source: "/coins/:address(0x[0-9a-fA-F]+)",           destination: "/coins/starknet/:address",            permanent: true },
      {
        source: "/docs",
        destination: "https://docs.medialane.io/docs",
        permanent: true,
      },
      {
        source: "/docs/:path*",
        destination: "https://docs.medialane.io/docs/:path*",
        permanent: true,
      },
      {
        source: "/launchpad/ip1155",
        destination: "/launchpad/nfteditions",
        permanent: true,
      },
      {
        source: "/launchpad/ip1155/:path*",
        destination: "/launchpad/nfteditions/:path*",
        permanent: true,
      },
      {
        source: "/learn",
        destination: "https://docs.medialane.io/learn",
        permanent: true,
      },
      {
        source: "/learn/:path*",
        destination: "https://docs.medialane.io/learn/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders({ frameAncestors: "'none'", permissions: ["camera", "microphone", "geolocation", "payment"] }),
      },
    ];
  },
};

export default nextConfig;
