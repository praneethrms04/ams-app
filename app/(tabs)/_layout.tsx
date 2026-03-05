import { Tabs } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';

export default function TabsLayout() {
  const role = useAuthStore((s) => s.user?.role ?? 'EMPLOYEE');

  const isManager = role === 'MANAGER';
  const isAdmin = role === 'ADMIN';

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {/* Employee / Manager / Admin home dashboard */}
      <Tabs.Screen name="index" options={{ title: 'Home' }} />

      {/* Employee tabs */}
      {!isManager && !isAdmin && (
        <>
          <Tabs.Screen name="history" options={{ title: 'History' }} />
          <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        </>
      )}

      {/* Manager tabs */}
      {isManager && (
        <>
          <Tabs.Screen name="manager/pending" options={{ title: 'Pending' }} />
          <Tabs.Screen name="manager/team" options={{ title: 'Team' }} />
          <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        </>
      )}

      {/* Admin tabs */}
      {isAdmin && (
        <>
          <Tabs.Screen name="admin/records" options={{ title: 'Records' }} />
          <Tabs.Screen name="admin/employees" options={{ title: 'Employees' }} />
          <Tabs.Screen name="admin/audit" options={{ title: 'Audit' }} />
          <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        </>
      )}
    </Tabs>
  );
}

