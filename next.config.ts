import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    '/*': [
      './drizzle/**/*', // Deine SQL-Migrationen
    ],
  },
};

export default nextConfig;
