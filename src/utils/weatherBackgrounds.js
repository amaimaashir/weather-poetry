/**
 * Get gradient colors based on weather condition
 * @param {string} weatherCondition - Weather condition text (e.g., 'Clear', 'Rain')
 * @returns {string[]} Array of hex color strings for gradient
 */
export const getWeatherGradient = (weatherCondition) => {
  if (!weatherCondition) {
    return ["#8B5CF6", "#EC4899", "#EF4444"];
  }

  const condition = weatherCondition.toLowerCase();

  if (condition.includes("clear")) {
    return ["#60A5FA", "#93C5FD", "#FDE68A"]; // Blue to Yellow
  }

  if (condition.includes("clouds")) {
    return ["#9CA3AF", "#D1D5DB", "#E5E7EB"]; // Gray tones
  }

  if (condition.includes("rain") || condition.includes("drizzle")) {
    return ["#475569", "#64748B", "#60A5FA"]; // Dark to Blue
  }

  if (condition.includes("thunderstorm")) {
    return ["#1F2937", "#7C3AED", "#374151"]; // Dark Purple
  }

  if (condition.includes("snow")) {
    return ["#DBEAFE", "#FFFFFF", "#BFDBFE"]; // White/Blue
  }

  if (
    condition.includes("mist") ||
    condition.includes("fog") ||
    condition.includes("haze") ||
    condition.includes("smoke")
  ) {
    return ["#D1D5DB", "#E5E7EB", "#F3F4F6"]; // Light Gray
  }

  // Default gradient
  return ["#8B5CF6", "#EC4899", "#EF4444"]; // Purple to Red
};
