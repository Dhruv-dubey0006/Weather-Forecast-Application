/**
 * Home Page
 * Main page with current weather, forecasts, and favorites
 */

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Section, Container } from '@/layouts';
import {
  CurrentWeather,
  WeatherHighlights,
  FavoriteCities,
  SearchBar,
  AirQuality,
  AddFavoriteModal,
} from '@/components/Weather';
import { HourlyForecast, WeeklyForecast } from '@/components/Forecast';
import { FullPageSpinner } from '@/components/UI';
import { Button } from '@/components/Common';
import { FiRefreshCw } from 'react-icons/fi';
import useFavorites from '@/hooks/useFavorites';
import useSearchHistory from '@/hooks/useSearchHistory';

import * as weatherAPI from '@/services/api';
import {
  setLoading,
  setCurrentWeather,
  setHourlyForecast,
  setForecast,
  setError,
  clearError,
} from '@/redux/slices/weatherSlice';
import { addToast } from '@/redux/slices/uiSlice';

const Home = () => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showAddFavoriteModal, setShowAddFavoriteModal] = useState(false);
  const [historySuggestions, setHistorySuggestions] = useState([]);

  const weather = useSelector((state) => state.weather);
  const {
    favorites,
    addToFavorites,
    removeFromFavoritesById,
    isFavorited,
    getFavoriteByLocation,
    fetchFavorites,
  } = useFavorites();
  const {
    recentSearches,
    searchStats,
    fetchRecentSearches,
    fetchSearchStats,
    addSearch,
    getAutocompleteSuggestions,
    deleteRecord,
    clearAllHistory,
  } = useSearchHistory();

  // Fetch weather data
  const fetchWeather = async (city, country = null) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());

      const [current, hourly, forecast] = await Promise.all([
        weatherAPI.getCurrentWeather(city, country),
        weatherAPI.getHourlyForecast(city, country),
        weatherAPI.getForecast(city, country),
      ]);

      dispatch(
        setCurrentWeather({
          current: current.data.current,
          location: current.data.location,
        })
      );
      dispatch(setHourlyForecast(hourly.data));
      dispatch(setForecast(forecast.data));

      // Add to search history
      try {
        await addSearch(current.data.location.city, current.data.location.country);
        // Refresh search history
        await Promise.all([
          fetchRecentSearches(10),
          fetchSearchStats(),
        ]);
      } catch (error) {
        console.error('Failed to save to history:', error);
      }

      dispatch(
        addToast({
          message: `Weather loaded for ${current.data.location.city}`,
          type: 'success',
        })
      );
    } catch (error) {
      dispatch(setError(error.message || 'Failed to fetch weather data'));
      dispatch(
        addToast({
          message: error.message || 'Failed to fetch weather data',
          type: 'error',
        })
      );
    }
  };

  // Handle search
  const handleSearch = async (query) => {
    if (!query || query.length < 2) return;
    await fetchWeather(query);
  };

  // Handle search suggestions
  const handleSearchChange = async (query) => {
    setSearchQuery(query);

    if (query.length < 2) {
      setSuggestions([]);
      setHistorySuggestions([]);
      return;
    }

    try {
      setLoadingSuggestions(true);

      // Get API suggestions and history suggestions in parallel
      const [apiResponse, historySuggs] = await Promise.all([
        weatherAPI.searchLocations(query),
        getAutocompleteSuggestions(query),
      ]);

      setSuggestions(apiResponse.data);
      setHistorySuggestions(historySuggs);
    } catch (error) {
      console.error('Search error:', error);
      setSuggestions([]);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  // Handle suggestion select
  const handleSuggestionSelect = (suggestion) => {
    setSearchQuery(suggestion.displayName);
    fetchWeather(suggestion.city, suggestion.country);
    setSuggestions([]);
  };

  // Handle current location
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      dispatch(
        addToast({
          message: 'Geolocation not supported in your browser',
          type: 'error',
        })
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await weatherAPI.getWeatherByCoordinates(latitude, longitude);
          dispatch(
            setCurrentWeather({
              current: response.data.current,
              location: response.data.location,
            })
          );
          setSearchQuery(`${response.data.location.city}, ${response.data.location.country}`);
          dispatch(
            addToast({
              message: 'Using your current location',
              type: 'success',
            })
          );
        } catch (error) {
          dispatch(
            addToast({
              message: 'Failed to get weather for your location',
              type: 'error',
            })
          );
        }
      },
      (error) => {
        dispatch(
          addToast({
            message: 'Failed to get your location',
            type: 'error',
          })
        );
      }
    );
  };

  // Handle add to favorites
  const handleAddFavorite = async (data) => {
    try {
      await addToFavorites(data.city, data.country, data.latitude, data.longitude);
      dispatch(
        addToast({
          message: `${data.city} added to favorites!`,
          type: 'success',
        })
      );
    } catch (error) {
      dispatch(
        addToast({
          message: error.message || 'Failed to add to favorites',
          type: 'error',
        })
      );
      throw error;
    }
  };

  // Handle toggle favorite
  const handleToggleFavorite = () => {
    if (!weather.current) return;

    const isFav = isFavorited(
      weather.location.city,
      weather.location.country
    );

    if (isFav) {
      // Remove from favorites
      const favorite = getFavoriteByLocation(
        weather.location.city,
        weather.location.country
      );
      if (favorite) {
        handleRemoveFavorite(favorite._id);
      }
    } else {
      // Show add favorite modal
      setShowAddFavoriteModal(true);
    }
  };

  // Handle favorite selection
  const handleFavoriteSelect = (city, country) => {
    setSearchQuery(`${city}, ${country}`);
    fetchWeather(city, country);
  };

  // Handle favorite removal
  const handleRemoveFavorite = async (id) => {
    try {
      await weatherAPI.removeFavorite(id);
      fetchFavorites();
      dispatch(
        addToast({
          message: 'Removed from favorites',
          type: 'success',
        })
      );
    } catch (error) {
      dispatch(
        addToast({
          message: 'Failed to remove favorite',
          type: 'error',
        })
      );
    }
  };

  // Initial load
  useEffect(() => {
    fetchFavorites();
    fetchRecentSearches(10);
    fetchSearchStats();
    // Fetch default city (London)
    fetchWeather('London', 'UK');
  }, [fetchFavorites, fetchRecentSearches, fetchSearchStats]);

  return (
    <div className="bg-gradient-to-b from-dark-950 via-dark-900 to-dark-800 min-h-screen">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Loading Spinner */}
      {weather.loading && <FullPageSpinner loading={true} />}

      {/* Hero Section - Search */}
      <Section spacing="lg" className="bg-gradient-to-b from-primary-600/20 to-transparent text-white border-b border-white/5 relative z-10">
        <Container>
          <div className="text-center mb-8">
            <h1 className="text-5xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-primary-200 to-accent-200 bg-clip-text text-transparent">
              Weather Forecast
            </h1>
            <p className="text-lg text-white/80">
              Premium weather intelligence for every location
            </p>
          </div>

          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onSearch={handleSearch}
            suggestions={suggestions}
            onSuggestionSelect={handleSuggestionSelect}
            onCurrentLocation={handleCurrentLocation}
            loading={loadingSuggestions}
            historySuggestions={historySuggestions}
          />
        </Container>
      </Section>

      {/* Main Content */}
      {weather.current && (
        <>
          {/* Current Weather */}
          <Section spacing="lg">
            <Container>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-dark-900 dark:text-white">Current Weather</h2>
                <Button
                  variant="outline"
                  size="sm"
                  icon={FiRefreshCw}
                  onClick={() => {
                    if (weather.location) {
                      fetchWeather(weather.location.city, weather.location.country);
                    }
                  }}
                >
                  Refresh
                </Button>
              </div>
              <CurrentWeather
                weather={{ current: weather.current, location: weather.location }}
                loading={weather.loading}
                isFavorited={isFavorited(weather.location?.city, weather.location?.country)}
                onFavoriteClick={handleToggleFavorite}
              />
            </Container>
          </Section>

          {/* Air Quality */}
          <Section spacing="lg">
            <Container>
              <AirQuality
                data={weather.current?.airQuality}
                loading={weather.loading}
              />
            </Container>
          </Section>

          {/* Weather Highlights */}
          <Section spacing="lg">
            <Container>
              <WeatherHighlights data={weather.current} loading={weather.loading} />
            </Container>
          </Section>

          {/* Hourly Forecast */}
          {weather.hourly.length > 0 && (
            <Section spacing="lg">
              <Container>
                <HourlyForecast data={weather.hourly} loading={weather.loading} />
              </Container>
            </Section>
          )}

          {/* Weekly Forecast */}
          {weather.forecast.length > 0 && (
            <Section spacing="lg">
              <Container>
                <WeeklyForecast data={weather.forecast} loading={weather.loading} />
              </Container>
            </Section>
          )}

          {/* Favorite Cities */}
          <Section spacing="lg">
            <Container>
              <FavoriteCities
                favorites={favorites}
                onSelect={handleFavoriteSelect}
                onRemove={handleRemoveFavorite}
                onAddClick={() => {
                  dispatch(
                    addToast({
                      message: 'Coming soon: Add favorites feature',
                      type: 'info',
                    })
                  );
                }}
              />
            </Container>
          </Section>

        </>
      )}

      {/* Error State */}
      {weather.error && (
        <Section spacing="lg">
          <Container>
            <div className="bg-danger-600/20 border-2 border-danger-400/50 rounded-xl p-6 text-center">
              <p className="text-danger-200 font-medium">{weather.error}</p>
              <Button
                variant="danger"
                size="sm"
                className="mt-4"
                onClick={() => fetchWeather('London', 'UK')}
              >
                Try Again
              </Button>
            </div>
          </Container>
        </Section>
      )}

      {/* Add Favorite Modal */}
      {weather.current && weather.location && (
        <AddFavoriteModal
          isOpen={showAddFavoriteModal}
          onClose={() => setShowAddFavoriteModal(false)}
          weatherData={{ ...weather.current, location: weather.location }}
          onConfirm={handleAddFavorite}
          loading={false}
        />
      )}
    </div>
  );
};

export default Home;
