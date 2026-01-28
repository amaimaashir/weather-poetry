import * as Location from "expo-location";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Share,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LoadingSpinner from "../src/components/LoadingSpinner";
import LocationInput from "../src/components/LocationInput";
import PoemDisplay from "../src/components/PoemDisplay";
import WeatherCard from "../src/components/WeatherCard";
import { generatePoem } from "../src/services/poemService";
import {
  getWeatherByCity,
  getWeatherByCoords,
} from "../src/services/weatherService";
import { getWeatherBackground } from "../src/utils/weatherBackgrounds";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [poem, setPoem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [error, setError] = useState("");

  const handleCitySearch = async (city) => {
    try {
      setLoading(true);
      setLoadingMessage("Fetching weather...");
      setError("");
      setPoem(null);

      const weatherData = await getWeatherByCity(city);
      setWeather(weatherData);

      setLoadingMessage("Crafting your poem...");
      const generatedPoem = await generatePoem(weatherData);
      setPoem(generatedPoem);
    } catch (err) {
      setError(err.message);
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUseLocation = async () => {
    try {
      setLoading(true);
      setLoadingMessage("Requesting permission...");
      setError("");

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError("Permission to access location was denied");
        return;
      }

      setLoadingMessage("Getting your location...");
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      setLoadingMessage("Fetching weather...");
      const weatherData = await getWeatherByCoords(latitude, longitude);
      setWeather(weatherData);

      setLoadingMessage("Crafting your poem...");
      const generatedPoem = await generatePoem(weatherData);
      setPoem(generatedPoem);
    } catch (err) {
      setError(err.message);
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (poem) {
      try {
        await Share.share({
          title: "Weather Poem",
          message: `${poem}\n\n🌤️ Generated from the weather in ${weather.name}`,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    }
  };

  const backgroundClass = weather
    ? getWeatherBackground(weather.weather[0].main)
    : "bg-gradient-to-br from-purple-500 via-pink-500 to-red-500";

  return (
    <SafeAreaView className={`flex-1 ${backgroundClass}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16 }}>
        <View className="py-12 items-center">
          <View className="items-center mb-12">
            <Text className="text-5xl font-bold text-white mb-4 text-center">
              🌦️ Weather Poetry
            </Text>
            <Text className="text-xl text-white/90 text-center">
              Let AI turn your weather into verse
            </Text>
          </View>

          <View className="w-full items-center gap-8">
            {!weather && !loading && (
              <LocationInput
                onSearch={handleCitySearch}
                onUseLocation={handleUseLocation}
              />
            )}

            {loading && <LoadingSpinner message={loadingMessage} />}

            {error ? (
              <View className="bg-red-500/20 border border-red-300 px-6 py-4 rounded-lg">
                <Text className="text-white">{error}</Text>
              </View>
            ) : null}

            {weather && !loading && (
              <>
                <WeatherCard weather={weather} />
                {poem && <PoemDisplay poem={poem} onShare={handleShare} />}

                <TouchableOpacity
                  onPress={() => {
                    setWeather(null);
                    setPoem(null);
                    setError("");
                  }}
                  className="px-6 py-3 bg-white/20 rounded-lg"
                >
                  <Text className="text-white font-medium">🔄 Try Another Location</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
