import { View, Text, Button } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import * as SecureStore from 'expo-secure-store';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const handleLogout = async () => {
    await SecureStore.deleteItemAsync('ams-access-token');
    await SecureStore.deleteItemAsync('ams-refresh-token');
    clearAuth();
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 8 }}>
        Profile
      </Text>
      <Text style={{ marginBottom: 4 }}>Name: {user?.name}</Text>
      <Text style={{ marginBottom: 4 }}>Phone: {user?.phone}</Text>
      <Text style={{ marginBottom: 16 }}>Role: {user?.role}</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

