import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/store/authStore';

export default function Index() {
  const isAuthenticated = useAuthStore((s) => !!s.user);
  const isFirstLogin = useAuthStore((s) => s.user?.is_first_login);

  // if (!isAuthenticated) {
  //   return <Redirect href="/login" />;
  // }

  // if (isFirstLogin) {
  //   return <Redirect href="/face-enrollment" />;
  // }

  return <Redirect href="/(tabs)" />;
}

