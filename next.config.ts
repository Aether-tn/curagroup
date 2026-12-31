import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isGithubPages = process.env.GITHUB_PAGES === "1";
const githubPagesBasePath = "/curagroup";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },

  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? githubPagesBasePath : "",
  },

  ...(isGithubPages
    ? {
        basePath: githubPagesBasePath,
        assetPrefix: githubPagesBasePath,
      }
    : {}),

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default withNextIntl(nextConfig);
