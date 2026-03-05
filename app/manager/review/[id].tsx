import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';

export default function ManagerReviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Manager review for record {id}</Text>
    </View>
  );
}

