import type { NextConfig } from 'next';

/**
 * next.config.ts
 *
 * CORS rewrite: Browser → Vercel /api/* → Backend
 * Ингэснээр frontend болон backend өөр domain дээр байсан ч
 * CORS алдаа гарахгүй.
 *
 * Хэрэв backend-ийг CORS зөвшөөрсөн бол rewrite хэрэггүй,
 * NEXT_PUBLIC_API_URL-г шууд ашиглана.
 */

const nextConfig: NextConfig = {
  // ── Output ────────────────────────────────────────────────────
  // 'standalone' нь Docker болон Railway-д тохиромжтой
  // Vercel дээр хэрэггүй тул comment болгосон
  // output: 'standalone',

  // ── Security Headers ──────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Clickjacking хамгаалалт
          { key: 'X-Frame-Options', value: 'DENY' },
          // MIME sniffing хамгаалалт
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // XSS хамгаалалт
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          // Referrer policy
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },

  // ── Environment variable runtime check ────────────────────────
  env: {
    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
    NEXT_PUBLIC_BACKEND_BASE_URL:
      process.env.NEXT_PUBLIC_BACKEND_BASE_URL ||
      (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1').replace('/api/v1', ''),
  },
};

export default nextConfig;
