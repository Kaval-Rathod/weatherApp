// Import axios for making API requests
import axios from 'axios';
// Import API configuration (includes API key and base URL)
import { API_CONFIG } from '../../config/constants';

// Create axios instance with base configuration
const weatherApiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,  // Base URL for all requests
  timeout: API_CONFIG.TIMEOUT,    // Request timeout (10 seconds)
});

// Function to get current weather for a city
export const getCurrentWeather = async (city) => {
  try {
    // Make API request to get weather data
    const response = await weatherApiClient.get('/weather', {
      params: {
        q: city,                      // City name
        appid: API_CONFIG.API_KEY,    // Your API key from .env file
        units: API_CONFIG.UNITS,      // Temperature units (metric/imperial)
      },
    });
    return response.data;  // Return the weather data
  } catch (error) {
    console.error('Error fetching current weather:', error);
    handleApiError(error, city);
  }
};

// Function to get 5-day weather forecast for a city
export const getForecast = async (city) => {
  try {
    // Make API request to get forecast data
    const response = await weatherApiClient.get('/forecast', {
      params: {
        q: city,                      // City name
        appid: API_CONFIG.API_KEY,    // Your API key from .env file
        units: API_CONFIG.UNITS,      // Temperature units
      },
    });
    return response.data;  // Return the forecast data
  } catch (error) {
    console.error('Error fetching forecast:', error);
    handleApiError(error, city);
  }
};

// Function to get weather by GPS coordinates (latitude & longitude)
export const getWeatherByCoords = async (lat, lon) => {
  try {
    const response = await weatherApiClient.get('/weather', {
      params: {
        lat,                          // Latitude
        lon,                          // Longitude
        appid: API_CONFIG.API_KEY,    // Your API key
        units: API_CONFIG.UNITS,      // Temperature units
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather by coordinates:', error);
    handleApiError(error, `${lat},${lon}`);
  }
};

// Function to get weather icon URL from icon code
export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

// Helper function to handle different types of API errors
const handleApiError = (error, location) => {
  // Check if API key is not activated yet
  if (error.response?.status === 401) {
    throw new Error(
      'API key is activating. Please wait 5-10 minutes after email confirmation.'
    );
  }
  // Check if location was not found
  if (error.response?.status === 404) {
    throw new Error(`Location "${location}" not found. Please check spelling.`);
  }
  // Check if too many requests
  if (error.response?.status === 429) {
    throw new Error('Too many requests. Please try again in a minute.');
  }
  // Generic error message
  throw new Error(
    error.response?.data?.message || 'Failed to fetch weather data. Please check your connection.'
  );
};
