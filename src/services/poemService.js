import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

/**
 * Generate a weather poem using Gemini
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

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const poem = response.text() || "Silent winds whisper through the void...";

    return poem;
  } catch (error) {
    console.error("Error generating poem:", error);
    throw error;
  }
};
