/**
 * Format date from timestamp
 * @param {number} timestamp - Unix timestamp
 * @param {string} format - Date format ('short', 'long', 'time')
 * @returns {string} Formatted date
 */
export const formatDate = (timestamp, format = 'short') => {
  const date = new Date(timestamp * 1000);
  
  switch (format) {
    case 'short':
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    case 'long':
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
      });
    case 'time':
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    default:
      return date.toLocaleDateString();
  }
};

/**
 * Capitalize first letter of string
 * @param {string} str - Input string
 * @returns {string} Capitalized string
 */
export const capitalizeFirstLetter = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Round number to specified decimals
 * @param {number} num - Number to round
 * @param {number} decimals - Number of decimal places
 * @returns {number} Rounded number
 */
export const roundNumber = (num, decimals = 0) => {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
};

/**
 * Group forecast data by day
 * @param {Array} forecastList - List of forecast items
 * @returns {Object} Grouped forecast by date
 */
export const groupForecastByDay = (forecastList) => {
  const grouped = {};
  
  forecastList.forEach((item) => {
    const dateKey = formatDate(item.dt, 'long');
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(item);
  });
  
  return grouped;
};
