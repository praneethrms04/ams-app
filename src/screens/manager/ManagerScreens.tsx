import { View, Text } from 'react-native';

interface Props {
  initialTab: 'dashboard' | 'pending' | 'team';
}

export default function ManagerScreens({ initialTab }: Props) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Manager {initialTab} (placeholder)</Text>
    </View>
  );
}

