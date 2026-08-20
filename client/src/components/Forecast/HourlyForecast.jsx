/**
 * Hourly Forecast Component
 * Display 24-hour forecast in a horizontal scrollable carousel
 */

import { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Card, Button } from '../Common';
import WeatherIcon from '../Weather/WeatherIcon';

const HourlyForecast = ({ data = [], loading = false }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (loading) {
    return (
      <Card title="Hourly Forecast" glass>
        <div className="h-32 bg-dark-100 rounded-lg animate-pulse" />
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card title="Hourly Forecast" glass>
        <p className="text-white/70 text-center py-8">No hourly data available</p>
      </Card>
    );
  }

  return (
    <Card title="Hourly Forecast (24h)" glass className="relative">
      <div className="flex items-center gap-4">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-primary-600/80 backdrop-blur rounded-lg hover:bg-primary-700 transition-colors text-white"
          aria-label="Scroll left"
        >
          <FiChevronLeft className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-12 py-4"
          style={{ scrollBehavior: 'smooth' }}
        >
          {data.map((hour) => (
            <HourlyCard key={hour.timeEpoch} hour={hour} />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-primary-600/80 backdrop-blur rounded-lg hover:bg-primary-700 transition-colors text-white"
          aria-label="Scroll right"
        >
          <FiChevronRight className="w-5 h-5" />
        </button>
      </div>
    </Card>
  );
};

/**
 * Individual Hourly Card
 */
const HourlyCard = ({ hour }) => {
  const time = new Date(hour.time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const temp = Math.round(hour.temperature.celsius);

  return (
    <div className="flex-shrink-0 w-20 bg-dark-900/40 backdrop-blur rounded-xl p-3 text-center hover:bg-dark-900/60 transition-colors border border-white/10">
      <p className="text-xs text-white/80 font-medium">{time}</p>
      <WeatherIcon
        icon={hour.condition.icon}
        code={hour.condition.code}
        isDay={hour.isDay}
        size="sm"
        className="mx-auto my-2"
      />
      <p className="text-sm font-bold text-white">{temp}°</p>
      <p className="text-xs text-white/70 mt-1">
        {hour.precipProbability}% 🌧️
      </p>
    </div>
  );
};

export default HourlyForecast;
