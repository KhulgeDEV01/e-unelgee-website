/**
 * Axios API Client
 * env.ts-с URL авч, JWT token автоматаар нэмдэг,
 * 401 дээр localStorage цэвэрлэж login руу redirect хийдэг.
 */
import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_URL, API_TIMEOUT } from './env';

// ── Storage keys — authStore-тэй ижил байх ёстой ────────────────
const STORAGE = {
  ACCESS_TOKEN:  'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER:          'user',
} as const;

// ── Instance үүсгэх ──────────────────────────────────────────────
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false,
});

// ── Request interceptor: Bearer token нэмэх ─────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window === 'undefined') return config; // SSR skip

    const token = localStorage.getItem(STORAGE.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Multipart form-д Content-Type-г axios өөрөө тохируулна
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: 401 → logout ──────────────────────────
let isRedirecting = false; // давхар redirect-аас сэргийлэх

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;
    const url = error.config?.url ?? '';

    // Auth endpoint-ууд дээр 401 гарвал redirect хийхгүй
    const isAuthUrl =
      url.includes('/auth/login') ||
      url.includes('/auth/register') ||
      url.includes('/auth/refresh');

    if (status === 401 && !isAuthUrl && !isRedirecting && typeof window !== 'undefined') {
      isRedirecting = true;

      // LocalStorage цэвэрлэх
      Object.values(STORAGE).forEach(key => localStorage.removeItem(key));

      // Login руу redirect
      window.location.href = '/login';

      // Redirect хийсний дараа flag буцаана (browser reload болно)
      setTimeout(() => { isRedirecting = false; }, 3000);
    }

    // 403 — эрх байхгүй, дуу чимгүй pass
    // 404 — хуудас олдохгүй, caller шийднэ
    // 5xx — backend алдаа, caller шийднэ

    return Promise.reject(error);
  }
);

export default apiClient;
