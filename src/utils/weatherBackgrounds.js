/**
 * Get background gradient classes based on weather condition
 * @param {string} weatherCondition - Weather condition text (e.g., 'Clear', 'Rain')
 * @returns {string} Tailwind CSS gradient classes
 */
export const getWeatherBackground = (weatherCondition) => {
  if (!weatherCondition) {
    return "bg-gradient-to-br from-purple-500 via-pink-500 to-red-500";
  }

  const condition = weatherCondition.toLowerCase();

  if (condition.includes("clear")) {
    return "bg-gradient-to-br from-blue-400 via-blue-300 to-yellow-200";
  }

  if (condition.includes("clouds")) {
    return "bg-gradient-to-br from-gray-400 via-gray-300 to-gray-200";
  }

  if (condition.includes("rain") || condition.includes("drizzle")) {
    return "bg-gradient-to-br from-slate-700 via-slate-600 to-blue-400";
  }

  if (condition.includes("thunderstorm")) {
    return "bg-gradient-to-br from-gray-900 via-purple-900 to-slate-800";
  }

  if (condition.includes("snow")) {
    return "bg-gradient-to-br from-blue-100 via-white to-blue-50";
  }

  if (
    condition.includes("mist") ||
    condition.includes("fog") ||
    condition.includes("haze") ||
    condition.includes("smoke")
  ) {
    return "bg-gradient-to-br from-gray-300 via-gray-200 to-slate-100";
  }

  // Default gradient
  return "bg-gradient-to-br from-purple-500 via-pink-500 to-red-500";
};
