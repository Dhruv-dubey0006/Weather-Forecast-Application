/**
 * Favorite Cities Component
 * Display favorite cities with quick access
 */

import { FiX, FiPlus } from 'react-icons/fi';
import { Card, Button, Badge } from '../Common';

const FavoriteCities = ({
  favorites = [],
  onSelect,
  onRemove,
  onAddClick,
  loading = false,
}) => {
  if (loading) {
    return (
      <Card title="Favorite Cities" glass>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-dark-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card title="Favorite Cities" glass>
      {favorites && favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {favorites.map((city) => (
            <FavoriteCity
              key={city._id}
              city={city}
              onSelect={() => onSelect(city.city, city.country)}
              onRemove={() => onRemove(city._id)}
            />
          ))}
          <AddButton onClick={onAddClick} />
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-white/70 mb-4">No favorite cities yet</p>
          <Button variant="primary" icon={FiPlus} onClick={onAddClick}>
            Add Favorite
          </Button>
        </div>
      )}
    </Card>
  );
};

/**
 * Individual Favorite City Card
 */
const FavoriteCity = ({ city, onSelect, onRemove }) => {
  return (
    <div
      onClick={onSelect}
      className="bg-dark-900/40 backdrop-blur rounded-xl p-4 hover:bg-dark-900/60 transition-colors cursor-pointer group relative border border-white/10"
    >
      {/* Remove Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="absolute top-2 right-2 p-1.5 bg-danger-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Remove favorite"
      >
        <FiX className="w-4 h-4" />
      </button>

      {/* City Info */}
      <h3 className="text-lg font-semibold text-white">{city.city}</h3>
      {city.country && (
        <p className="text-sm text-white/70 mt-1">{city.country}</p>
      )}

      {/* Coordinates */}
      <div className="mt-3 text-xs text-white/60">
        <p>📍 {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°</p>
      </div>

      {/* Added Date */}
      {city.createdAt && (
        <p className="text-xs text-white/60 mt-2">
          Added: {new Date(city.createdAt).toLocaleDateString()}
        </p>
      )}
    </div>
  );
};

/**
 * Add Favorite Button
 */
const AddButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="bg-white/10 backdrop-blur rounded-lg p-4 hover:bg-white/20 transition-colors flex flex-col items-center justify-center min-h-24 group"
  >
    <div className="w-12 h-12 rounded-full bg-primary-500/20 group-hover:bg-primary-500/30 flex items-center justify-center transition-colors mb-2">
      <FiPlus className="w-6 h-6 text-primary-600" />
    </div>
    <p className="text-sm font-medium text-primary-600">Add Favorite</p>
  </button>
);

export default FavoriteCities;
