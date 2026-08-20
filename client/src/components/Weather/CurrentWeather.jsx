/**
 * Current Weather Component
 * Display current weather conditions with detailed information
 */

import { FiStar } from 'react-icons/fi';
import { Card, Button } from '../Common';
import WeatherIcon from './WeatherIcon';

const CurrentWeather = ({
  weather,
  loading = false,
  isFavorited = false,
  onFavoriteClick,
}) => {
  if (loading) {
    return (
      <Card className="animate-pulse">
        <div className="h-64 bg-dark-100 rounded-lg" />
      </Card>
    );
  }

  if (!weather || !weather.current) {
    return (
      <Card className="text-center py-8">
        <p className="text-dark-500">No weather data available</p>
      </Card>
    );
  }

  const { location, current } = weather;
  const temp = current.temperature.celsius;
  const feelsLike = current.feelsLike.celsius;
  const condition = current.condition;
  const humidity = current.humidity;
  const windSpeed = current.windSpeed.kmh;
  const visibility = current.visibility.km;
  const uvIndex = current.uvIndex;

  return (
    <Card glass padding="lg" className="relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-600/10 pointer-events-none" />

      <div className="relative">
        {/* Location Header with Favorite Button */}
        <div className="mb-6 flex justify-between items-start gap-4">
          <div>
            <h1 className="text-4xl font-bold text-white">
              {location.city}
              {location.region && <span className="text-lg text-white/70 ml-2">{location.region}</span>}
            </h1>
            <p className="text-white/70 mt-1">{location.country}</p>
          </div>
          {onFavoriteClick && (
            <Button
              variant={isFavorited ? 'primary' : 'outline'}
              icon={FiStar}
              onClick={onFavoriteClick}
              title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorited ? 'Favorited' : 'Add'}
            </Button>
          )}
        </div>

        {/* Main Weather Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Temperature */}
          <div className="flex items-center gap-4">
            <WeatherIcon
              icon={condition.icon}
              code={condition.code}
              isDay={current.isDay}
              size="xl"
            />
            <div>
              <div className="text-6xl font-bold text-white">{Math.round(temp)}°</div>
              <p className="text-lg text-white/80">{condition.text}</p>
              <p className="text-sm text-white/70">Feels like {Math.round(feelsLike)}°</p>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <QuickInfoBox label="Humidity" value={`${humidity}%`} />
            <QuickInfoBox label="Wind" value={`${Math.round(windSpeed)} km/h`} />
            <QuickInfoBox label="Visibility" value={`${visibility} km`} />
            <QuickInfoBox label="UV Index" value={Math.round(uvIndex * 10) / 10} />
          </div>
        </div>

        {/* Detailed Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-white/20">
          <InfoRow
            label="Pressure"
            value={`${current.pressure.mb} mb`}
          />
          <InfoRow
            label="Wind Direction"
            value={current.windDirection.direction}
          />
          <InfoRow
            label="Cloud Coverage"
            value={`${current.cloudPercentage}%`}
          />
        </div>
      </div>
    </Card>
  );
};

/**
 * Quick Info Box Component
 */
const QuickInfoBox = ({ label, value }) => (
  <div className="bg-dark-900/40 backdrop-blur rounded-lg p-3 text-center border border-white/10">
    <p className="text-xs text-white/80 uppercase tracking-wide font-semibold">{label}</p>
    <p className="text-lg font-semibold text-white mt-1">{value}</p>
  </div>
);

/**
 * Info Row Component
 */
const InfoRow = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-xs text-white/70 uppercase font-semibold">{label}</span>
    <span className="text-base font-semibold text-white mt-1">{value}</span>
  </div>
);

export default CurrentWeather;
