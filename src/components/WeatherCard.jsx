export default function WeatherCard({ weather }) {
  const { name, main, weather: weatherArray } = weather;
  const condition = weatherArray[0];

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/30">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-2">{name}</h2>
        <div className="text-6xl mb-4">{getWeatherIcon(condition.main)}</div>
        <p className="text-2xl text-white/90 capitalize mb-4">
          {condition.description}
        </p>
        <div className="flex justify-center gap-8 text-white">
          <div>
            <p className="text-5xl font-bold">{Math.round(main.temp)}°</p>
            <p className="text-sm opacity-80">Temperature</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">
              {Math.round(main.feels_like)}°
            </p>
            <p className="text-sm opacity-80">Feels Like</p>
          </div>
        </div>
      </div>
    </div>
  );
}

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
