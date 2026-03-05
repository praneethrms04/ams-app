import api from './client';

export interface LoginRequest {
  phone: string;
  otp: string;
  device_id: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    name: string;
    phone: string;
    role: 'EMPLOYEE' | 'MANAGER' | 'ADMIN';
    is_first_login?: boolean;
  };
}

export const authApi = {
  requestOtp: (phone: string) =>
    api.post('/auth/request-otp', { phone }),
  verifyOtp: (payload: LoginRequest) =>
    api.post<LoginResponse>('/auth/verify-otp', payload),
};

export const attendanceApi = {
  getToday: () => api.get('/attendance/today'),
};

