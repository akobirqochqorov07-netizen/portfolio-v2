import type { NextConfig } from 'next';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const basePath =
  process.env.GITHUB_ACTIONS === 'true' && repoName
    ? `/${repoName}`
    : (process.env.NEXT_PUBLIC_BASE_PATH ?? '');

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
