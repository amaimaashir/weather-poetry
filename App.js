import { toPng } from "html-to-image";
import { useState } from "react";
import {
    getWeatherByCity,
    getWeatherByCoords,
} from "./services/weatherService";
import LoadingSpinner from "./src/components/LoadingSpinner";
import LocationInput from "./src/components/LocationInput";
import PoemDisplay from "./src/components/PoemDisplay";
import WeatherCard from "./src/components/WeatherCard";
import { generatePoem } from "./src/services/poemService";
import { getWeatherBackground } from "./src/utils/weatherBackgrounds";
function App() {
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
    } finally {
      setLoading(false);
    }
  };

  const handleUseLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      setLoadingMessage("Getting your location...");
      setError("");

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;

            setLoadingMessage("Fetching weather...");
            const weatherData = await getWeatherByCoords(latitude, longitude);
            setWeather(weatherData);

            setLoadingMessage("Crafting your poem...");
            const generatedPoem = await generatePoem(weatherData);
            setPoem(generatedPoem);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        },
        () => {
          setError("Unable to get your location");
          setLoading(false);
        },
      );
    } else {
      setError("Geolocation is not supported by your browser");
    }
  };

  const handleShare = async () => {
    if (navigator.share && poem) {
      try {
        await navigator.share({
          title: "Weather Poem",
          text: `${poem}\n\n🌤️ Generated from the weather in ${weather.name}`,
        });
      } catch (err) {
        console.log("Share failed:", err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(poem);
      alert("Poem copied to clipboard!");
    }
  };
  const [savedPoems, setSavedPoems] = useState(() => {
    const saved = localStorage.getItem("savedPoems");
    return saved ? JSON.parse(saved) : [];
  });

  const savePoem = () => {
    const newPoem = {
      id: Date.now(),
      poem,
      city: weather.name,
      condition: weather.weather[0].description,
      date: new Date().toISOString(),
    };
    const updated = [...savedPoems, newPoem];
    setSavedPoems(updated);
    localStorage.setItem("savedPoems", JSON.stringify(updated));
  };

  const downloadPoemImage = async (elementRef) => {
    try {
      const dataUrl = await toPng(elementRef.current);
      const link = document.createElement("a");
      link.download = "weather-poem.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to download:", err);
    }
  };

  const backgroundClass = weather
    ? getWeatherBackground(weather.weather[0].main)
    : "bg-gradient-to-br from-purple-500 via-pink-500 to-red-500";

  return (
    <div
      className={`min-h-screen ${backgroundClass} transition-all duration-1000 p-4`}
    >
      <div className="max-w-6xl mx-auto py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🌦️ Weather Poetry
          </h1>
          <p className="text-xl text-white/90">
            Let AI turn your weather into verse
          </p>
        </header>

        <div className="flex flex-col items-center gap-8">
          {!weather && !loading && (
            <LocationInput
              onSearch={handleCitySearch}
              onUseLocation={handleUseLocation}
            />
          )}

          {loading && <LoadingSpinner message={loadingMessage} />}

          {error && (
            <div className="bg-red-500/20 backdrop-blur-sm border border-red-300 text-white px-6 py-4 rounded-lg">
              {error}
            </div>
          )}

          {weather && !loading && (
            <>
              <WeatherCard weather={weather} />
              {poem && <PoemDisplay poem={poem} onShare={handleShare} />}

              <button
                onClick={() => {
                  setWeather(null);
                  setPoem(null);
                  setError("");
                }}
                className="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all text-white font-medium"
              >
                🔄 Try Another Location
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
