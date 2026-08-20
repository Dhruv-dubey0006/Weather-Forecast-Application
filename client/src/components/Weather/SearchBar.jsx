/**
 * Search Bar Component
 * Location search with autocomplete suggestions
 */

import { useEffect, useRef, useState } from 'react';
import { FiSearch, FiMapPin, FiX } from 'react-icons/fi';
import { Input, Button } from '../Common';

const SearchBar = ({
  value,
  onChange,
  onSearch,
  suggestions = [],
  onSuggestionSelect,
  onCurrentLocation,
  loading = false,
  error = null,
  historySuggestions = [],
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef(null);

  // Combine API suggestions and history suggestions
  const allSuggestions = suggestions.length > 0 ? suggestions : historySuggestions;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionClick = (suggestion) => {
    onSuggestionSelect(suggestion);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      {/* Search Input */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Input
            placeholder="Search city or coordinates..."
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setShowSuggestions(e.target.value.length > 0);
            }}
            icon={FiSearch}
            iconPosition="left"
            error={error}
            fullWidth
            className="pr-10"
          />
          {value && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600"
              aria-label="Clear search"
            >
              <FiX className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Search Button */}
        <Button
          variant="primary"
          size="md"
          onClick={() => onSearch(value)}
          loading={loading}
          disabled={!value || value.length < 2}
        >
          <span className="hidden sm:inline">Search</span>
          <FiSearch className="w-5 h-5 sm:hidden" />
        </Button>

        {/* Current Location Button */}
        <Button
          variant="secondary"
          size="md"
          icon={FiMapPin}
          onClick={onCurrentLocation}
          disabled={loading}
          title="Use my current location"
        >
          <span className="hidden sm:inline">Location</span>
        </Button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && allSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-dark-800/95 backdrop-blur-xl rounded-xl shadow-2xl z-50 overflow-hidden border border-white/20">
          <div className="max-h-96 overflow-y-auto">
            {allSuggestions.map((suggestion, index) => (
              <SuggestionItem
                key={index}
                suggestion={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
              />
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {showSuggestions && value && allSuggestions.length === 0 && !loading && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-dark-800/95 backdrop-blur-xl rounded-xl shadow-2xl z-50 p-4 text-center text-white/60 border border-white/20">
          No locations found for "{value}"
        </div>
      )}
    </div>
  );
};

/**
 * Suggestion Item Component
 */
const SuggestionItem = ({ suggestion, onClick }) => {
  const { displayName, city, country, region } = suggestion;

  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors border-b border-white/5 last:border-0 flex items-center gap-3"
    >
      <FiMapPin className="w-5 h-5 text-primary-400 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-white truncate">{city}</p>
        {region && (
          <p className="text-sm text-white/60 truncate">
            {region}, {country}
          </p>
        )}
        {!region && <p className="text-sm text-white/60 truncate">{country}</p>}
      </div>
    </button>
  );
};

export default SearchBar;
