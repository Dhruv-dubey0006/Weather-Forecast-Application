/**
 * Weather Highlights Component
 * Display key weather metrics in a grid
 */

import { Card, Badge } from '../Common';
import {
  FiSun,
  FiWind,
  FiEye,
  FiDroplet,
  FiBarChart2,
} from 'react-icons/fi';

const WeatherHighlights = ({ data, loading = false }) => {
  if (loading) {
    return (
      <Card title="Weather Highlights" glass>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 bg-dark-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card title="Weather Highlights" glass>
        <p className="text-dark-500 text-center py-8">No data available</p>
      </Card>
    );
  }

  const highlights = [
    {
      label: 'UV Index',
      value: Math.round(data.uvIndex * 10) / 10,
      unit: '',
      icon: FiSun,
      color: 'primary',
      info: getUVLevel(data.uvIndex),
    },
    {
      label: 'Wind Speed',
      value: Math.round(data.windSpeed.kmh),
      unit: 'km/h',
      icon: FiWind,
      color: 'secondary',
      info: data.windDirection.direction,
    },
    {
      label: 'Visibility',
      value: data.visibility.km,
      unit: 'km',
      icon: FiEye,
      color: 'accent',
      info: 'Visibility distance',
    },
    {
      label: 'Humidity',
      value: data.humidity,
      unit: '%',
      icon: FiDroplet,
      color: 'primary',
      info: 'Relative humidity',
    },
    {
      label: 'Pressure',
      value: data.pressure.mb,
      unit: 'mb',
      icon: FiBarChart2,
      color: 'secondary',
      info: 'Air pressure',
    },
    {
      label: 'Cloud Cover',
      value: data.cloudPercentage,
      unit: '%',
      icon: FiBarChart2,
      color: 'accent',
      info: 'Cloud coverage',
    },
  ];

  return (
    <Card title="Weather Highlights" glass>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {highlights.map((highlight) => (
          <HighlightCard key={highlight.label} highlight={highlight} />
        ))}
      </div>
    </Card>
  );
};

/**
 * Individual Highlight Card
 */
const HighlightCard = ({ highlight }) => {
  const Icon = highlight.icon;

  return (
    <div className="bg-dark-900/40 backdrop-blur rounded-lg p-4 hover:bg-dark-900/50 transition-colors border border-white/10">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm text-white font-semibold">{highlight.label}</p>
          <p className="text-xs text-white/70 mt-1">{highlight.info}</p>
        </div>
        <Icon className="w-5 h-5 text-white/80 flex-shrink-0" />
      </div>

      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-white">{highlight.value}</span>
        {highlight.unit && <span className="text-sm text-white/80">{highlight.unit}</span>}
      </div>
    </div>
  );
};

/**
 * Get UV Level Label
 */
const getUVLevel = (uv) => {
  if (uv < 3) return 'Low';
  if (uv < 6) return 'Moderate';
  if (uv < 8) return 'High';
  if (uv < 11) return 'Very High';
  return 'Extreme';
};

export default WeatherHighlights;
