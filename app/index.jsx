// Main Home Screen - Shows current weather and search
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DisplayWeather from '../src/components/DisplayWather';
import SearchBar from '../src/components/SearchBar';
import { useWeather } from '../src/context/WeatherContext';

export default function HomeScreen() {
  // Get weather functions from context
  const { fetchWeatherData, loading } = useWeather();
  const router = useRouter();

  // Handle city search
  const handleSearch = (city) => {
    fetchWeatherData(city);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <View style={styles.content}>
        {/* Search bar to enter city name */}
        <SearchBar onSearch={handleSearch} loading={loading} />
        
        {/* Display current weather */}
        <DisplayWeather />
        
        {/* Button to view 5-day forecast */}
        <TouchableOpacity 
          style={styles.forecastButton}
          onPress={() => router.push('/forecast')}
        >
          <Ionicons name="calendar" size={20} color="#FFF" style={styles.buttonIcon} />
          <Text style={styles.forecastButtonText}>View 5-Day Forecast</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
  },
  forecastButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonIcon: {
    marginRight: 8,
  },
  forecastButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
