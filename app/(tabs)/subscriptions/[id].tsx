import { View, Text, TouchableOpacity } from 'react-native'
import { useLocalSearchParams, useRouter } from "expo-router";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <View>
      <Text>Subscription Details: {id}</Text>
      <TouchableOpacity onPress={() => router.back()}>
        <Text>Go back</Text>
      </TouchableOpacity>
    </View>
  )
}

export default SubscriptionDetails