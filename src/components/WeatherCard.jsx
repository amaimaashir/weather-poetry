import { View, Text } from "react-native";

function getWeatherIcon(condition) {
  const icons = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
  };
  return icons[condition] || "🌤️";
}

export default function WeatherCard({ weather }) {
  const { name, main, weather: weatherArray } = weather;
  const condition = weatherArray[0];

  return (
    <View className="bg-white/20 rounded-2xl p-6 border border-white/30 w-full max-w-md">
      <View className="items-center">
        <Text className="text-4xl font-bold text-white mb-2">{name}</Text>
        <Text className="text-6xl mb-4">{getWeatherIcon(condition.main)}</Text>
        <Text className="text-2xl text-white/90 capitalize mb-4">
          {condition.description}
        </Text>
        <View className="flex-row justify-center gap-8">
          <View className="items-center">
            <Text className="text-5xl font-bold text-white">{Math.round(main.temp)}°</Text>
            <Text className="text-sm text-white opacity-80">Temperature</Text>
          </View>
          <View className="items-center">
            <Text className="text-3xl font-semibold text-white">
              {Math.round(main.feels_like)}°
            </Text>
            <Text className="text-sm text-white opacity-80">Feels Like</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
