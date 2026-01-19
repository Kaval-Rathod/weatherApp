// Root Layout - Sets up navigation and context providers
import { Stack } from "expo-router";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WeatherProvider } from "../src/context/WeatherContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      {/* WeatherProvider makes weather data available to all screens */}
      <WeatherProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#007AFF',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          {/* Home screen - shows current weather */}
          <Stack.Screen 
            name="index" 
            options={{ 
              title: 'Weather App',
            }} 
          />
          
          {/* Forecast screen - shows 5-day forecast */}
          <Stack.Screen 
            name="forecast" 
            options={{ 
              title: 'Detailed Forecast',
            }} 
          />
        </Stack>
      </WeatherProvider>
    </SafeAreaProvider>
  );
}

