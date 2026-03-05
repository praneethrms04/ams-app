import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { attendanceApi, authApi, LoginRequest } from '../api/services';
import { useAttendanceStore } from '../store/attendanceStore';
import { useAuthStore } from '../store/authStore';
import * as SecureStore from 'expo-secure-store';

export const queryKeys = {
  today: ['attendance', 'today'] as const,
};

export function useTodayRecord() {
  const setTodayRecord = useAttendanceStore((s) => s.setTodayRecord);

  return useQuery({
    queryKey: queryKeys.today,
    queryFn: async () => {
      const res = await attendanceApi.getToday();
      setTodayRecord(res.data);
      return res.data;
    },
    refetchInterval: 60_000,
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (payload: LoginRequest) => authApi.verifyOtp(payload),
    onSuccess: async (res) => {
      const { access_token, refresh_token, user } = res.data;
      await SecureStore.setItemAsync('ams-access-token', access_token);
      await SecureStore.setItemAsync('ams-refresh-token', refresh_token);
      setAuth({
        user,
        accessToken: access_token,
        refreshToken: refresh_token,
      });
      await queryClient.invalidateQueries();
    },
  });
}

