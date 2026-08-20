/**
 * Weather Icon Component
 * Display weather condition icons with animated effects
 */

const WeatherIcon = ({
  icon,
  code,
  isDay = true,
  size = 'md',
  animated = true,
  className = '',
}) => {
  const sizeMap = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
    xl: 'w-32 h-32',
  };

  const animationClass = animated ? 'animate-pulse-slow' : '';

  // Fallback: create a simple weather emoji based on code
  const getWeatherEmoji = (code) => {
    // WeatherAPI.com weather code mappings
    if (code === 1000) return isDay ? '☀️' : '🌙';
    if (code === 1003) return isDay ? '⛅' : '☁️';
    if (code === 1006) return '☁️';
    if (code === 1009) return '☁️';
    if ([1030, 1135, 1147].includes(code)) return '🌫️';
    if (code === 1063) return '🌧️';
    if (code === 1066) return '❄️';
    if (code === 1069) return '🌨️';
    if (code === 1072) return '🌧️';
    if (code === 1087) return '⛈️';
    if (code === 1114) return '🌨️';
    if (code === 1117) return '🌨️';
    if ([1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1240, 1243, 1246, 1249, 1252].includes(code)) return '🌧️';
    if ([1255, 1258, 1261, 1264, 1273, 1276, 1279, 1282].includes(code)) return '🌨️';
    return isDay ? '☀️' : '🌙';
  };

  return (
    <img
      src={icon}
      alt={`Weather condition code ${code}`}
      className={`${sizeMap[size]} ${animationClass} ${className} object-contain`}
      onError={(e) => {
        e.target.alt = getWeatherEmoji(code);
      }}
    />
  );
};

export default WeatherIcon;
