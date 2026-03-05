import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { useAuthStore } from '../store/authStore';

const API_BASE_URL =
  (Constants.expoConfig?.extra as { API_BASE_URL?: string } | undefined)
    ?.API_BASE_URL ?? 'https://your-api.example.com/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('ams-access-token');
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        const refreshToken = await SecureStore.getItemAsync('ams-refresh-token');
        if (!refreshToken) {
          throw new Error('No refresh token');
        }
        const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refresh_token: refreshToken,
        });
        const { access_token, refresh_token: newRefreshToken } = res.data;

        await SecureStore.setItemAsync('ams-access-token', access_token);
        await SecureStore.setItemAsync('ams-refresh-token', newRefreshToken);

        useAuthStore
          .getState()
          .setAuth({
            user: useAuthStore.getState().user!,
            accessToken: access_token,
            refreshToken: newRefreshToken,
          });

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch {
        await SecureStore.deleteItemAsync('ams-access-token');
        await SecureStore.deleteItemAsync('ams-refresh-token');
        useAuthStore.getState().clearAuth();
      }
    }

    return Promise.reject(error);
  },
);

export default api;

