import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// next-intl بتقرأ إعداداتها من i18n/request.ts
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://i.ibb.co/**")],
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
