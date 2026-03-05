import NetInfo from '@react-native-community/netinfo';
import { useAttendanceStore } from '../store/attendanceStore';

export function startOfflineSync() {
  const { offlineQueue, dequeueOffline } = useAttendanceStore.getState();

  NetInfo.addEventListener((state) => {
    if (state.isConnected && state.isInternetReachable) {
      offlineQueue.forEach((item) => {
        if (item.retries >= 5) {
          dequeueOffline(item.id);
        }
        // TODO: send to server and on success, dequeue
      });
    }
  });
}

