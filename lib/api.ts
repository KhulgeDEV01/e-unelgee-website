import apiClient from './apiClient';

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
}

export const login = async (email: string, password: string): Promise<AuthResult> => {
  const { data } = await apiClient.post<ApiResponse<AuthResult>>('/auth/login', { email, password });
  const result = data.data;

  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', result.accessToken);
    localStorage.setItem('refresh_token', result.refreshToken);
    localStorage.setItem('user', JSON.stringify(result.user));
  }
  return result;
};

export const logout = async () => {
  try {
    await apiClient.post('/auth/logout');
  } finally {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
    }
  }
};

export const getStoredUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
};

export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('access_token');
};

export const getClaims = async () => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/claims');
  return data.data;
};

export const getVehicles = async () => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/vehicles');
  return data.data;
};

export const getAdminStats = async () => {
  const { data } = await apiClient.get<ApiResponse<any>>('/admin/stats');
  return data.data;
};

export const getAdminQuickStats = async () => {
  const { data } = await apiClient.get<ApiResponse<any>>('/admin/quick-stats');
  return data.data;
};

export const getClaimsByStatus = async () => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/admin/claims-by-status');
  return data.data;
};

export const getClaimsByDay = async (days = 7) => {
  const { data } = await apiClient.get<ApiResponse<any[]>>(`/admin/claims-by-day?days=${days}`);
  return data.data;
};

export const getTopDamageTypes = async () => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/admin/top-damage-types');
  return data.data;
};

export const getFraudAlerts = async () => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/admin/fraud-alerts');
  return data.data;
};

export const getDisputedClaims = async () => {
  const { data } = await apiClient.get<ApiResponse<any[]>>('/admin/disputed-claims');
  return data.data;
};
