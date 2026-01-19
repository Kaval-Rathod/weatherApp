import React, { createContext, useContext, useEffect, useState } from 'react';
import { APP_CONFIG } from '../config/constants';
import { getCurrentWeather, getForecast } from '../services/api/weatherApi';

const WeatherContext = createContext();

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};

export const WeatherProvider = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedCities, setSearchedCities] = useState([]);
  const [currentCity, setCurrentCity] = useState(APP_CONFIG.DEFAULT_CITY);

  // Fetch weather data for a city
  const fetchWeatherData = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ]);
      
      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setCurrentCity(city);
      
      // Add to searched cities if not already present
      if (!searchedCities.includes(city)) {
        setSearchedCities((prev) => [city, ...prev].slice(0, APP_CONFIG.MAX_RECENT_CITIES));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
      console.error('Error fetching weather data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load default city on mount
  useEffect(() => {
    fetchWeatherData(currentCity);
  }, []);

  const value = {
    currentWeather,
    forecast,
    loading,
    error,
    searchedCities,
    currentCity,
    fetchWeatherData,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};
