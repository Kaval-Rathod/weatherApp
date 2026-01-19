import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { getWeatherIconUrl } from '../services/api/weatherApi';
import { roundNumber } from '../utils/helpers';

const ForecastCard = ({ forecastItem, dayName, time }) => {
  const iconUrl = getWeatherIconUrl(forecastItem.weather[0].icon);

  return (
    <View style={styles.card}>
      <Text style={styles.day}>{dayName}</Text>
      <Text style={styles.time}>{time}</Text>
      
      <Image
        source={{ uri: iconUrl }}
        style={styles.icon}
        resizeMode="contain"
      />
      
      <Text style={styles.temp}>{roundNumber(forecastItem.main.temp)}°C</Text>
      <Text style={styles.description}>{forecastItem.weather[0].description}</Text>
      
      <View style={styles.details}>
        <Text style={styles.detailText}>💧 {forecastItem.main.humidity}%</Text>
        <Text style={styles.detailText}>💨 {forecastItem.wind.speed} m/s</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    margin: 8,
    width: 160,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  day: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  time: {
    fontSize: 12,
    color: '#999',
    marginBottom: 10,
  },
  icon: {
    width: 60,
    height: 60,
  },
  temp: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginVertical: 5,
  },
  description: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 5,
  },
  detailText: {
    fontSize: 11,
    color: '#999',
  },
});

export default ForecastCard;
