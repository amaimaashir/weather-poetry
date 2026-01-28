import Anthropic from "@anthropic-ai/sdk";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

const anthropic = new Anthropic({
  apiKey: API_KEY,
  // Ensure the client works in a browser-like environment (React Native) if needed,
  // though usually API calls are safer on backend.
  // For Expo/RN, we might need dangerouslyAllowBrowser: true if running directly in app
  // (Note: standard practice advises against client-side keys, but following user constraints).
  dangerouslyAllowBrowser: true,
});

/**
 * Generate a weather poem using Claude
 * @param {Object} weatherData - Weather data object
 * @returns {Promise<string>} Generated poem
 */
export const generatePoem = async (weatherData) => {
  try {
    const { weather, main, name } = weatherData;
    const condition = weather[0]?.main || "Unknown";
    const temp = main?.temp || 0;
    const feelsLike = main?.feels_like || 0;

    const prompt = `Write a short, atmospheric poem (4-6 lines) about the current weather in ${name}. 
    Conditions: ${condition}, Temperature: ${temp}°C, Feels like: ${feelsLike}°C. 
    Make it evocative and immersive.`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514", // Hypothetical future model or simplified for purpose
      max_tokens: 300,
      messages: [{ role: "user", content: prompt }],
    });

    // Extract text content from response
    const poem =
      message.content[0]?.text || "Silent winds whisper through the void...";

    return poem;
  } catch (error) {
    console.error("Error generating poem:", error);
    // Fallback or rethrow
    throw error;
  }
};
