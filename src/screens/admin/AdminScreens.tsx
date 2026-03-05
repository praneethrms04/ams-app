import { View, Text } from 'react-native';

interface Props {
  initialTab: 'dashboard' | 'records' | 'employees' | 'audit';
}

export default function AdminScreens({ initialTab }: Props) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Admin {initialTab} (placeholder)</Text>
    </View>
  );
}

