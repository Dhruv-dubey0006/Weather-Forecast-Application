/**
 * Weekly Forecast Component
 * Display 7-day forecast in a grid
 */

import { Card } from '../Common';
import WeatherIcon from '../Weather/WeatherIcon';

const WeeklyForecast = ({ data = [], loading = false }) => {
  if (loading) {
    return (
      <Card title="7-Day Forecast" glass>
        <div className="h-40 bg-dark-100 rounded-lg animate-pulse" />
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card title="7-Day Forecast" glass>
        <p className="text-white/70 text-center py-8">No forecast data available</p>
      </Card>
    );
  }

  return (
    <Card title="7-Day Forecast" glass>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        {data.map((day) => (
          <DayCard key={day.dateEpoch} day={day} />
        ))}
      </div>
    </Card>
  );
};

/**
 * Individual Day Card
 */
const DayCard = ({ day }) => {
  const date = new Date(day.date);
  const dayName = date.toLocaleDateString([], { weekday: 'short' });
  const dayNum = date.toLocaleDateString([], { day: 'numeric' });

  const maxTemp = Math.round(day.day.maxTemperature.celsius);
  const minTemp = Math.round(day.day.minTemperature.celsius);
  const rainChance = day.day.chanceOfRain;

  return (
    <div className="bg-dark-900/40 backdrop-blur rounded-xl p-4 hover:bg-dark-900/60 transition-colors text-center border border-white/10">
      {/* Date */}
      <p className="text-sm font-semibold text-white">{dayName}</p>
      <p className="text-xs text-white/70">{dayNum}</p>

      {/* Weather Icon */}
      <WeatherIcon
        icon={day.day.condition.icon}
        code={day.day.condition.code}
        isDay={true}
        size="md"
        className="mx-auto my-3"
      />

      {/* Condition */}
      <p className="text-xs text-white/80 mb-3 line-clamp-2">{day.day.condition.text}</p>

      {/* Temperature */}
      <div className="flex gap-2 justify-center mb-2">
        <span className="text-sm font-bold text-white">{maxTemp}°</span>
        <span className="text-sm text-white/70">{minTemp}°</span>
      </div>

      {/* Rain Chance */}
      <p className="text-xs text-white/70">
        💧 {rainChance}%
      </p>

      {/* Humidity */}
      <p className="text-xs text-white/70 mt-2">
        💨 {Math.round(day.day.avgHumidity)}%
      </p>
    </div>
  );
};

export default WeeklyForecast;
