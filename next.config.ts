import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? "/3rd-sem" : "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  ...(basePath ? { basePath, assetPrefix: `${basePath}/` } : {}),
};

export default config;
