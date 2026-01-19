# OpenWeather Mobile App

A simple and elegant mobile weather application built with React Native and Expo that displays current weather conditions and 5-day forecasts using the OpenWeatherMap API.

## Features

- 🔍 **City Search**: Search for weather in any city worldwide
- 🌡️ **Current Weather**: Display current temperature, weather description, and conditions
- 📅 **5-Day Forecast**: View detailed hourly forecasts for the next 5 days
- 🎨 **Beautiful UI**: Clean, modern interface with weather icons
- 📱 **Navigation**: Seamless navigation between current weather and forecast screens
- 🔄 **State Management**: Global state management using React Context API
- ⚡ **Real-time Updates**: Fetch fresh weather data on demand

## Screenshots

The app includes:
- Home screen with current weather and search functionality
- Detailed forecast screen with hourly predictions
- Weather icons and visual indicators
- Humidity, pressure, wind speed, and cloudiness metrics

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- An [OpenWeatherMap API key](https://openweathermap.org/api) (free tier available)

## Installation

1. **Clone the repository** (or navigate to your project directory):
   ```bash
   cd OpenWeather
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Configure API Key**:
   
   Open `src/config/constants.js` and replace `YOUR_API_KEY_HERE` with your OpenWeatherMap API key:
   
   ```javascript
   export const API_CONFIG = {
     API_KEY: 'your_actual_api_key_here',
     // ... other config
   };
   ```

   To get a free API key:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to API keys section
   - Copy your API key

## Running the App

### Development Mode

Start the Expo development server:

```bash
npm start
```
or
```bash
expo start
```

This will open the Expo Developer Tools in your browser.

### Running on Physical Device

1. Install the **Expo Go** app on your iOS or Android device
2. Scan the QR code from the Expo Developer Tools
3. The app will load on your device

### Running on Emulator/Simulator

**Android:**
```bash
npm run android
```

**iOS (macOS only):**
```bash
npm run ios
```

**Web:**
```bash
npm run web
```

## Project Structure

```
OpenWeather/
├── app/                      # Expo Router + Screens
│   ├── _layout.tsx          # Root layout with providers
│   ├── index.jsx            # Home route export
│   ├── home.jsx             # Home screen (main)
│   ├── forecast.jsx         # Forecast route export
│   └── forecast-detail.jsx  # Forecast screen (detailed)
│
├── src/                     # All source code
│   ├── components/         # Reusable UI components
│   │   ├── SearchBar.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── ForecastCard.jsx
│   │   └── DisplayWather.jsx
│   │
│   ├── context/            # State management
│   │   └── WeatherContext.js
│   │
│   ├── services/           # External services & APIs
│   │   └── api/
│   │       └── weatherApi.js
│   │
│   ├── utils/              # Helper functions
│   │   └── helpers.js
│   │
│   └── config/             # Configuration
│       └── constants.js
│
├── assets/                 # Static assets
│   └── images/
│
└── Configuration Files
    ├── package.json
    ├── app.json
    └── README.md
```

## Usage

### Search for a City

1. Open the app
2. Type a city name in the search bar
3. Press the search button or hit enter
4. View the current weather and upcoming forecast

### View Detailed Forecast

1. From the home screen, tap "View 5-Day Forecast"
2. Scroll through hourly forecasts grouped by day
3. Swipe horizontally to see all time slots for each day

### Weather Information Displayed

- **Current Weather:**
  - Temperature (°C)
  - "Feels like" temperature
  - Weather description with icon
  - Humidity percentage
  - Atmospheric pressure
  - Wind speed
  - Cloudiness percentage
  - High/Low temperatures

- **Forecast:**
  - Date and time
  - Temperature
  - Weather conditions
  - Humidity and wind speed

## API Integration
All API calls are made using [axios](https://axios-http.com/) and are centralized in `src/services/api/weatherApi.js`.

## Configuration

All app configuration is centralized in `src/config/constants.js`:

- **API_CONFIG**: API endpoints, keys, timeout settings
- **APP_CONFIG**: App defaults (city, cache size)
- **COLORS**: App color scheme
- **THEME**: Spacing, shadows, border radius

This makes it easy to modify settings in one place.
The app uses the [OpenWeatherMap API](https://openweathermap.org/api) with the following endpoints:

- **Current Weather**: `GET /data/2.5/weather`
- **5-Day Forecast**: `GET /data/2.5/forecast`

All API calls are made using [axios](https://axios-http.com/) and are centralized in `services/weatherService.js`.

## State Management

The app uses **React Context API** for global state management:

- `WeatherContext` provides:
  - Current weather data
  - Forecast data
  - Loading states
  - Error handling
  - City search functionality
  - Recently searched cities

## Styling

The app uses **React Native StyleSheet** for styling with:

- Consistent color scheme
- Modern card-based layouts
- Responsive design
- Shadow effects and elevations
- Custom icons from @expo/vector-icons

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development and build platform
- **Expo Router** - File-based navigation
- **React Context API** - State management
- **Axios** - HTTP client for API requests
- **OpenWeatherMap API** - Weather data source
- **@expo/vector-icons** - Icon library

## Troubleshooting

### API Key Issues

If you see "Failed to fetch weather data":
- Verify your API key is correct
- Ensure the API key is activated (can take a few minutes after creation)
- Check you haven't exceeded the free tier rate limits

### Network Errors

- Ensure your device has internet connectivity
- Check if the OpenWeatherMap API is accessible from your network
- Try searching for a different city name

### Build Errors

If you encounter build issues:
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
expo start --clear
```

## Future Enhancements

Potential features to add:
- [ ] Current location weather
- [ ] Temperature unit toggle (Celsius/Fahrenheit)
- [ ] Favorite cities list
- [ ] Weather alerts and notifications
- [ ] Dark mode support
- [ ] Extended 7-day forecast
- [ ] Weather maps and radar
- [ ] Offline caching

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from [Expo Vector Icons](https://icons.expo.fyi/)
- Built with [React Native](https://reactnative.dev/) and [Expo](https://expo.dev/)

## Support

For issues, questions, or contributions, please open an issue in the repository.

---

**Happy Weather Tracking! 🌤️**

