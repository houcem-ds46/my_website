const isGithubActions = process.env.GITHUB_ACTIONS || false;

let assetPrefix = "";
let basePath = "";

if (isGithubActions) {
  const repo = process.env.GITHUB_REPOSITORY.replace(/.*?\//, "");
  assetPrefix = `/${repo}/`;
  basePath = `/${repo}`;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for `next build` only: next dev 14.x wrongly reports missing
  // generateStaticParams on dynamic routes when output is "export".
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  assetPrefix: assetPrefix,
  basePath: basePath,
  env: {
    // exposed so raw <img> URLs can be prefixed (see withBasePath in src/lib/utils.ts)
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
