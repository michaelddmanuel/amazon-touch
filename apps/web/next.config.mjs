/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export so the site deploys as plain files (no server) from the monorepo.
  output: "export",
  images: { unoptimized: true },
  // Compile the shared workspace packages (plain TypeScript source).
  transpilePackages: ["@amazon-touch/tokens", "@amazon-touch/core"],
};

export default nextConfig;
