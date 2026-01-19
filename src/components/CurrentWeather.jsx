import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { getWeatherIconUrl } from '../services/api/weatherApi';
import { roundNumber } from '../utils/helpers';

const CurrentWeather = ({ weatherData }) => {
  if (!weatherData) {
    return (
      <View style={styles.container}>
        <Text style={styles.noData}>No weather data available</Text>
      </View>
    );
  }

  const {
    name,
    sys,
    main,
    weather,
    wind,
    clouds,
  } = weatherData;

  const iconUrl = getWeatherIconUrl(weather[0].icon);

  return (
    <View style={styles.container}>
      <Text style={styles.cityName}>
        {name}, {sys.country}
      </Text>
      
      <Image
        source={{ uri: iconUrl }}
        style={styles.weatherIcon}
        resizeMode="contain"
      />
      
      <Text style={styles.temperature}>{roundNumber(main.temp)}°C</Text>
      <Text style={styles.description}>{weather[0].description}</Text>
      <Text style={styles.feelsLike}>Feels like {roundNumber(main.feels_like)}°C</Text>

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Ionicons name="water" size={24} color="#007AFF" />
          <Text style={styles.detailLabel}>Humidity</Text>
          <Text style={styles.detailValue}>{main.humidity}%</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="speedometer" size={24} color="#007AFF" />
          <Text style={styles.detailLabel}>Pressure</Text>
          <Text style={styles.detailValue}>{main.pressure} hPa</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="arrow-up" size={24} color="#007AFF" />
          <Text style={styles.detailLabel}>Wind</Text>
          <Text style={styles.detailValue}>{wind.speed} m/s</Text>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="cloud" size={24} color="#007AFF" />
          <Text style={styles.detailLabel}>Cloudiness</Text>
          <Text style={styles.detailValue}>{clouds.all}%</Text>
        </View>
      </View>

      <View style={styles.tempRange}>
        <Text style={styles.tempRangeText}>
          H: {roundNumber(main.temp_max)}° L: {roundNumber(main.temp_min)}°
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  noData: {
    fontSize: 16,
    color: '#999',
    padding: 20,
  },
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  weatherIcon: {
    width: 120,
    height: 120,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#333',
  },
  description: {
    fontSize: 20,
    color: '#666',
    textTransform: 'capitalize',
    marginBottom: 5,
  },
  feelsLike: {
    fontSize: 16,
    color: '#999',
    marginBottom: 20,
  },
  detailsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  detailItem: {
    alignItems: 'center',
    width: '45%',
    marginBottom: 15,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  tempRange: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    width: '80%',
    alignItems: 'center',
  },
  tempRangeText: {
    fontSize: 16,
    color: '#666',
  },
});

export default CurrentWeather;
