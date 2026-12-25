const pages = process.env.GITHUB_PAGES === "true";
export default {
  devIndicators: false,
  experimental: { cpus: 3 },
  ...(pages
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {}),
};
