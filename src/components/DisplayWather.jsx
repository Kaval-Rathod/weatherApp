import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useWeather } from '../context/WeatherContext';
import CurrentWeather from './CurrentWeather';
import ForecastCard from './ForecastCard';

const DisplayWeather = () => {
  const { currentWeather, forecast, loading, error } = useWeather();

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading weather data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>❌ {error}</Text>
        <Text style={styles.errorSubtext}>Please try searching for another city</Text>
      </View>
    );
  }

  // Get next 24 hours forecast (8 items, every 3 hours)
  const upcomingForecast = forecast?.list?.slice(0, 8) || [];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <CurrentWeather weatherData={currentWeather} />
      
      {upcomingForecast.length > 0 && (
        <View style={styles.forecastSection}>
          <Text style={styles.forecastTitle}>Upcoming Forecast</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.forecastList}
          >
            {upcomingForecast.map((item, index) => (
              <ForecastCard key={index} forecastItem={item} />
            ))}
          </ScrollView>
        </View>
      )}
    </ScrollView>
  );
};

export default DisplayWeather;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 18,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 10,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  forecastSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  forecastTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 16,
    marginBottom: 10,
  },
  forecastList: {
    paddingLeft: 8,
    paddingRight: 8,
  },
});