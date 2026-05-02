/**
 * API функцуудын төвлөрсөн файл
 * Бүх endpoint дуудлагыг энд хадгална.
 */
import apiClient from './apiClient';
import { toAbsoluteUrl, ENABLE_ADMIN_PANEL } from './env';

// ── Types ────────────────────────────────────────────────────────
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: 'user' | 'adjuster' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  insurancePolicyNumber?: string;
  insuranceProvider?: string;
  createdAt: string;
}

export interface AuthResult {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  message?: string;
}

// ── Storage helpers ──────────────────────────────────────────────
const STORAGE = {
  ACCESS_TOKEN:  'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER:          'user',
} as const;

// ── Auth ─────────────────────────────────────────────────────────
export const login = async (email: string, password: string): Promise<AuthResult> => {
  const { data } = await apiClient.post<ApiResponse<AuthResult>>('/auth/login', { email, password });
  const result = data.data;

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE.ACCESS_TOKEN,  result.accessToken);
    localStorage.setItem(STORAGE.REFRESH_TOKEN, result.refreshToken);

    // /auth/me-с бүрэн profile татаж хадгална
    try {
      const { data: meData } = await apiClient.get<ApiResponse<User>>('/auth/me');
      localStorage.setItem(STORAGE.USER, JSON.stringify(meData.data));
      result.user = meData.data;
    } catch {
      localStorage.setItem(STORAGE.USER, JSON.stringify(result.user));
    }
  }

  return result;
};

export const logout = async (): Promise<void> => {
  try {
    await apiClient.post('/auth/logout');
  } catch {
    // 401 байсан ч localStorage цэвэрлэнэ
  } finally {
    if (typeof window !== 'undefined') {
      Object.values(STORAGE).forEach(k => localStorage.removeItem(k));
    }
  }
};

export const getStoredUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem(STORAGE.ACCESS_TOKEN);
};

// ── Claims ───────────────────────────────────────────────────────
export const getClaims = async (): Promise<any[]> => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/claims');
  return data.data ?? [];
};

export const getClaimById = async (id: string): Promise<any> => {
  const { data } = await apiClient.get<ApiResponse<any>>(`/claims/${id}`);
  return data.data;
};

// ── Vehicles ─────────────────────────────────────────────────────
export const getVehicles = async (): Promise<any[]> => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/vehicles');
  return data.data ?? [];
};

// ── Images ───────────────────────────────────────────────────────
/**
 * Backend-с ирсэн /uploads/xxx.jpg → бүрэн URL болгох
 */
export const toImageUrl = (fileUrl: string): string => toAbsoluteUrl(fileUrl);

// ── Admin (зөвхөн admin/adjuster эрхтэй хэрэглэгчид) ───────────
function unwrap<T>(raw: any): T {
  // TransformInterceptor: { success, data: { data: T } } эсвэл { success, data: T }
  if (raw?.data?.data !== undefined) return raw.data.data;
  if (raw?.data !== undefined) return raw.data;
  return raw;
}

export const getAdminStats = async (): Promise<any> => {
  if (!ENABLE_ADMIN_PANEL) return null;
  const { data } = await apiClient.get('/admin/stats');
  return unwrap(data);
};

export const getAdminQuickStats = async (): Promise<any> => {
  if (!ENABLE_ADMIN_PANEL) return null;
  const { data } = await apiClient.get('/admin/quick-stats');
  return unwrap(data);
};

export const getClaimsByStatus = async (): Promise<any[]> => {
  const { data } = await apiClient.get('/admin/claims-by-status');
  const result = unwrap<any[]>(data);
  return Array.isArray(result) ? result : [];
};

export const getClaimsByDay = async (days = 7): Promise<any[]> => {
  const { data } = await apiClient.get(`/admin/claims-by-day?days=${days}`);
  const result = unwrap<any[]>(data);
  return Array.isArray(result) ? result : [];
};

export const getTopDamageTypes = async (): Promise<any[]> => {
  const { data } = await apiClient.get('/admin/top-damage-types');
  const result = unwrap<any[]>(data);
  return Array.isArray(result) ? result : [];
};

export const getFraudAlerts = async (): Promise<any[]> => {
  if (!ENABLE_ADMIN_PANEL) return [];
  const { data } = await apiClient.get('/admin/fraud-alerts');
  const result = unwrap<any[]>(data);
  return Array.isArray(result) ? result : [];
};

export const getDisputedClaims = async (): Promise<any[]> => {
  const { data } = await apiClient.get('/admin/disputed-claims');
  const result = unwrap<any[]>(data);
  return Array.isArray(result) ? result : [];
};
