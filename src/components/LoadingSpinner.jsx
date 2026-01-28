import { View, Text, ActivityIndicator } from "react-native";

export default function LoadingSpinner({ message }) {
  return (
    <View className="flex flex-col items-center gap-4">
      <ActivityIndicator size="large" color="#ffffff" />
      <Text className="text-white text-lg">{message}</Text>
    </View>
  );
}
