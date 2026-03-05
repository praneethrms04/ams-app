import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';

export default function RecordDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Record detail for {id}</Text>
    </View>
  );
}

