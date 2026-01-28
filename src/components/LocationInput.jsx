import { useState } from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";

export default function LocationInput({ onSearch, onUseLocation }) {
  const [city, setCity] = useState("");

  const handleSubmit = () => {
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <View className="w-full max-w-md space-y-4">
      <View className="flex-row gap-2">
        <TextInput
          value={city}
          onChangeText={setCity}
          placeholder="Enter city name..."
          placeholderTextColor="rgba(255, 255, 255, 0.6)"
          className="flex-1 px-4 py-3 rounded-lg border-2 border-white/30 bg-white/20 text-white"
          onSubmitEditing={handleSubmit}
        />
        <TouchableOpacity
          onPress={handleSubmit}
          className="px-6 py-3 bg-white/30 rounded-lg"
        >
          <Text className="text-white font-medium">Search</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={onUseLocation}
        className="w-full px-4 py-3 bg-white/20 rounded-lg"
      >
        <Text className="text-white font-medium text-center">📍 Use My Location</Text>
      </TouchableOpacity>
    </View>
  );
}
