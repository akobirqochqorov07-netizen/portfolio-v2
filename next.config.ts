import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const basePath =
  process.env.GITHUB_ACTIONS === 'true' && repoName
    ? `/${repoName}`
    : (process.env.NEXT_PUBLIC_BASE_PATH ?? '');

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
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
}
