/**
 * Air Quality Component
 * Display air quality index and pollution levels
 */

import { Card, Badge } from '../Common';

const AirQuality = ({ data, loading = false }) => {
  if (loading) {
    return (
      <Card className="animate-pulse">
        <div className="h-48 bg-dark-100 rounded-lg" />
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="text-center py-8">
        <p className="text-white/70">No air quality data available</p>
      </Card>
    );
  }

  const getAQILabel = (index) => {
    if (index === 1) return 'Good';
    if (index === 2) return 'Fair';
    if (index === 3) return 'Moderate';
    if (index === 4) return 'Poor';
    if (index === 5) return 'Very Poor';
    return 'Unknown';
  };

  const getAQIColor = (index) => {
    if (index === 1) return 'success-solid';
    if (index === 2) return 'primary';
    if (index === 3) return 'warning';
    if (index === 4) return 'danger';
    if (index === 5) return 'danger-solid';
    return 'default';
  };

  const aqiIndex = data.usEpaIndex || data.gbDefraIndex || null;
  const aqiLabel = aqiIndex ? getAQILabel(aqiIndex) : 'N/A';

  return (
    <Card title="Air Quality" glass padding="lg">
      {/* Main AQI Display */}
      {aqiIndex && (
        <div className="mb-6 text-center">
          <Badge variant={getAQIColor(aqiIndex)} size="lg" className="mb-2">
            {aqiLabel}
          </Badge>
          <p className="text-sm text-white/70 mt-2">US EPA Index: {aqiIndex}/5</p>
        </div>
      )}

      {/* Pollution Levels Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <PollutantBox
          label="PM2.5"
          value={data.pm25}
          unit="µg/m³"
          info="Fine particles"
        />
        <PollutantBox
          label="PM10"
          value={data.pm10}
          unit="µg/m³"
          info="Coarse particles"
        />
        <PollutantBox
          label="O₃"
          value={data.o3}
          unit="µg/m³"
          info="Ozone"
        />
        <PollutantBox
          label="NO₂"
          value={data.no2}
          unit="µg/m³"
          info="Nitrogen dioxide"
        />
        <PollutantBox
          label="SO₂"
          value={data.so2}
          unit="µg/m³"
          info="Sulfur dioxide"
        />
        <PollutantBox
          label="CO"
          value={data.co}
          unit="µg/m³"
          info="Carbon monoxide"
        />
      </div>

      {/* Health Advisory */}
      <div className="mt-6 p-4 bg-warning-600/20 border border-warning-400/50 rounded-lg">
        <p className="text-sm text-warning-200">
          <strong>Health Tip:</strong> Check current air quality levels before outdoor activities.
          Consider wearing N95 masks if PM2.5 levels are high.
        </p>
      </div>
    </Card>
  );
};

/**
 * Pollutant Box Component
 */
const PollutantBox = ({ label, value, unit, info }) => (
  <div className="bg-dark-900/40 backdrop-blur rounded-xl p-3 border border-white/10">
    <p className="text-xs font-semibold text-white/80 uppercase">{label}</p>
    <p className="text-2xl font-bold text-white mt-1">{Math.round(value * 10) / 10}</p>
    <p className="text-xs text-white/60 mt-0.5">{unit}</p>
    <p className="text-xs text-white/70 mt-1">{info}</p>
  </div>
);

export default AirQuality;
