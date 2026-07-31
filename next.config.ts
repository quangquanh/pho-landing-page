import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/nhuong-quyen-dau-homemade",
        destination: "/nhuong-quyen-bun-que-co-nga",
        permanent: true,
      },
      {
        source: "/nhuong-quyen-dau-homemade/",
        destination: "/nhuong-quyen-bun-que-co-nga",
        permanent: true,
      },
      {
        source: "/en/nhuong-quyen-dau-homemade",
        destination: "/en/nhuong-quyen-bun-que-co-nga",
        permanent: true,
      },
      {
        source: "/en/nhuong-quyen-dau-homemade/",
        destination: "/en/nhuong-quyen-bun-que-co-nga",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
