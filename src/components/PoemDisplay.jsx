import { View, Text, TouchableOpacity } from "react-native";

export default function PoemDisplay({ poem, onShare }) {
  return (
    <View className="bg-white/20 rounded-2xl p-8 border border-white/30 max-w-2xl w-full">
      <Text className="text-2xl font-semibold text-white mb-6 text-center">
        ✨ Your Weather Poem
      </Text>
      <Text className="text-white text-lg italic text-center mb-6">
        {poem}
      </Text>
      <TouchableOpacity
        onPress={onShare}
        className="w-full px-6 py-3 bg-white/30 rounded-lg"
      >
        <Text className="text-white font-medium text-center">📤 Share Poem</Text>
      </TouchableOpacity>
    </View>
  );
}
