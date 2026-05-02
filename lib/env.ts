/**
 * Environment variables — нэг газраас удирдах
 * Бүх env утгуудыг энд дамжуулна.
 * Startup-д validate хийж алдааг эрт илрүүлнэ.
 */

// ── Validation helper ────────────────────────────────────────────
function requireEnv(key: string, fallback?: string): string {
  const value = process.env[key] || fallback;
  if (!value) {
    // Production build-д warning (throw бол build fail болно)
    console.warn(
      `[env] ⚠️  ${key} тохируулагдаагүй байна. .env.local файлд нэмнэ үү.`
    );
    return '';
  }
  return value;
}

function boolEnv(key: string, fallback = true): boolean {
  const v = process.env[key];
  if (v === undefined) return fallback;
  return v === 'true' || v === '1';
}

// ── API ──────────────────────────────────────────────────────────
export const API_URL = requireEnv(
  'NEXT_PUBLIC_API_URL',
  'http://localhost:3000/api/v1'
);

export const BACKEND_BASE_URL = requireEnv(
  'NEXT_PUBLIC_BACKEND_BASE_URL',
  // API_URL-с автоматаар гаргаж авах
  API_URL.replace('/api/v1', '').replace(/\/$/, '')
);

export const API_TIMEOUT = parseInt(
  process.env.NEXT_PUBLIC_API_TIMEOUT || '30000',
  10
);

// ── App ──────────────────────────────────────────────────────────
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'е-Үнэлгээ';
export const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0';

// ── Feature flags ────────────────────────────────────────────────
export const ENABLE_ADMIN_PANEL = boolEnv('NEXT_PUBLIC_ENABLE_ADMIN_PANEL', true);
export const ENABLE_FRAUD_DETECTION = boolEnv('NEXT_PUBLIC_ENABLE_FRAUD_DETECTION', true);

// ── Helpers ──────────────────────────────────────────────────────

/**
 * Backend-с ирсэн харьцангуй URL-г бүрэн URL болгох
 * Жишэ: /uploads/image.jpg → https://backend.com/uploads/image.jpg
 */
export function toAbsoluteUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const base = BACKEND_BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/**
 * Env тохиргоог console-д хэвлэх (dev only)
 */
export function logEnvSummary(): void {
  if (process.env.NODE_ENV !== 'development') return;
  console.log('[env] Тохиргоо:');
  console.log(`  API_URL:          ${API_URL}`);
  console.log(`  BACKEND_BASE_URL: ${BACKEND_BASE_URL}`);
  console.log(`  ADMIN_PANEL:      ${ENABLE_ADMIN_PANEL}`);
  console.log(`  FRAUD_DETECTION:  ${ENABLE_FRAUD_DETECTION}`);
}
