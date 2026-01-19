// Forecast Screen - Shows 5-day weather forecast
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ForecastCard from '../src/components/ForecastCard';
import { useWeather } from '../src/context/WeatherContext';
import { groupForecastByDay } from '../src/utils/helpers';

export default function ForecastScreen() {
  // Get forecast data from weather context
  const { forecast, loading, error, currentCity } = useWeather();

  // Show loading spinner while fetching data
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading forecast data...</Text>
      </View>
    );
  }

  // Show error message if something went wrong
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>❌ {error}</Text>
        <Text style={styles.errorSubtext}>Unable to load forecast</Text>
      </View>
    );
  }

  // Show message if no data available
  if (!forecast || !forecast.list) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.noDataText}>No forecast data available</Text>
      </View>
    );
  }

  // Group forecast data by day (each day will have multiple time slots)
  const groupedForecast = groupForecastByDay(forecast.list);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header showing city name */}
      <View style={styles.header}>
        <Text style={styles.title}>5-Day Forecast</Text>
        <Text style={styles.subtitle}>{currentCity}</Text>
      </View>
      
      {/* Scrollable list of forecast cards grouped by day */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {Object.entries(groupedForecast).map(([dateKey, items], index) => (
          <View key={index} style={styles.daySection}>
            {/* Day title (e.g., "Monday, Jan 20") */}
            <Text style={styles.dayTitle}>{dateKey}</Text>
            
            {/* Horizontal scroll for different times of the day */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.dayForecast}
            >
              {items.map((item, itemIndex) => (
                <ForecastCard key={itemIndex} forecastItem={item} />
              ))}
            </ScrollView>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  scrollView: {
    flex: 1,
  },
  daySection: {
    marginVertical: 10,
  },
  dayTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 16,
    marginBottom: 10,
    marginTop: 10,
  },
  dayForecast: {
    paddingLeft: 8,
    paddingRight: 8,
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
  noDataText: {
    fontSize: 16,
    color: '#999',
  },
});
