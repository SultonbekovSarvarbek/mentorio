import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Permissions-Policy",
            value: "publickey-credentials-get=*, payment=*, fullscreen=*",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
