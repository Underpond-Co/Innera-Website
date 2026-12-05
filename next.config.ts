import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Slike su unapred optimizovane (WebP) i služe se direktno sa CDN-a,
  // bez prolaska kroz funkciju za obradu slika pri svakom zahtevu.
  images: { unoptimized: true },
};

export default nextConfig;
