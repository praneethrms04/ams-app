import { View, Text } from 'react-native';
import { useTodayRecord } from '../../hooks/useQueries';
import { useAuthStore } from '../../store/authStore';

export default function DashboardScreen() {
  const user = useAuthStore((s) => s.user);
  const { data: today } = useTodayRecord();

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 22, fontWeight: '600', marginBottom: 8 }}>
        Hello, {user?.name ?? 'Employee'}
      </Text>
      <Text style={{ marginBottom: 16 }}>
        Today status: {today?.status ?? 'No record'}
      </Text>
    </View>
  );
}

