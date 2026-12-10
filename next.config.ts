import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const isVercel = process.env.VERCEL === '1';
const isExport = isProd && !isVercel && process.env.NEXT_EXPORT === 'true';
const backendBaseUrl = (
  process.env.SIPKK_BACKEND_BASE_URL ||
  'https://alfredtakoi.net/villa-admin'
).replace(/\/+$/, '');

// Development / Vercel: root ('')
// cPanel static export: subfolder ('/villa') jika NEXT_PUBLIC_BASE_PATH di-set
const basePath = isVercel
  ? ''
  : isProd
    ? (process.env.NEXT_PUBLIC_BASE_PATH || '')
    : '';

const nextConfig: NextConfig = {
  ...(isExport ? { output: 'export' } : {}),
  basePath: basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  ...(!isExport
    ? {
        async rewrites() {
          return {
            fallback: [
              // Semua /api/* diteruskan ke backend Yii2 di Laragon
              {
                source: '/api/:path*',
                destination: `${backendBaseUrl}/api/:path*`,
              },
              // Static uploads dari backend Laragon
              {
                source: '/uploads/:path*',
                destination: `${backendBaseUrl}/uploads/:path*`,
              },
              {
                source: '/booking-app/uploads/:path*',
                destination: `${backendBaseUrl}/uploads/:path*`,
              },
            ],
          };
        },
      }
    : {}),
};

export default nextConfig;

