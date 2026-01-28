import { useState } from "react";

export default function LocationInput({ onSearch, onUseLocation }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="flex-1 px-4 py-3 rounded-lg border-2 border-white/30 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:border-white/60"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-white/30 backdrop-blur-sm rounded-lg hover:bg-white/40 transition-all text-white font-medium"
        >
          Search
        </button>
      </form>

      <button
        onClick={onUseLocation}
        className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all text-white font-medium"
      >
        📍 Use My Location
      </button>
    </div>
  );
}
