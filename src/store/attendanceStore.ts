import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface TodayRecord {
  id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'OPEN' | 'CLOSED';
  checkInTime?: string;
  checkOutTime?: string;
}

export interface OfflineQueueItem {
  id: string;
  payload: unknown;
  retries: number;
  createdAt: string;
}

interface AttendanceState {
  todayRecord: TodayRecord | null;
  offlineQueue: OfflineQueueItem[];
  setTodayRecord: (record: TodayRecord | null) => void;
  enqueueOffline: (item: OfflineQueueItem) => void;
  dequeueOffline: (id: string) => void;
}

export const useAttendanceStore = create<AttendanceState>()(
  persist(
    (set, get) => ({
      todayRecord: null,
      offlineQueue: [],
      setTodayRecord: (todayRecord) => set({ todayRecord }),
      enqueueOffline: (item) =>
        set({ offlineQueue: [...get().offlineQueue, item] }),
      dequeueOffline: (id) =>
        set({
          offlineQueue: get().offlineQueue.filter((item) => item.id !== id),
        }),
    }),
    {
      name: 'ams-attendance',
      getStorage: () => AsyncStorage,
    },
  ),
);

