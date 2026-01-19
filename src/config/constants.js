// Import Constants to access environment variables
import Constants from 'expo-constants';

// Weather API configuration
export const API_CONFIG = {
  // OpenWeatherMap API base URL
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  
  // API Key from .env file
  API_KEY: Constants.expoConfig?.extra?.API_KEY || '',
  
  // Request timeout in milliseconds (10 seconds)
  TIMEOUT: 10000,
  
  // Temperature units (metric = Celsius, imperial = Fahrenheit)
  UNITS: 'metric',
};

export const APP_CONFIG = {
  DEFAULT_CITY: 'ahmedabad',
  MAX_RECENT_CITIES: 5,
};

export const COLORS = {
  primary: '#007AFF',
  background: '#F8F9FA',
  cardBackground: '#FFFFFF',
  textPrimary: '#333333',
  textSecondary: '#666666',
  textTertiary: '#999999',
  error: '#FF3B30',
  success: '#34C759',
};

export const THEME = {
  borderRadius: {
    small: 12,
    medium: 15,
    large: 20,
    round: 25,
  },
  spacing: {
    xs: 5,
    sm: 10,
    md: 15,
    lg: 20,
    xl: 30,
  },
  shadow: {
    light: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};
