/**
 * Add Favorite Modal Component
 * Modal for adding a location to favorites
 */

import { useState, useEffect } from 'react';
import { FiStar, FiMapPin } from 'react-icons/fi';
import { Modal, Button, Input, Badge } from '../Common';

const AddFavoriteModal = ({
  isOpen,
  onClose,
  weatherData,
  onConfirm,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    city: '',
    country: '',
  });
  const [error, setError] = useState(null);

  // Populate form when modal opens
  useEffect(() => {
    if (isOpen && weatherData) {
      setFormData({
        city: weatherData.location.city || '',
        country: weatherData.location.country || '',
      });
      setError(null);
    }
  }, [isOpen, weatherData]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError(null);
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.city.trim()) {
      setError('City name is required');
      return;
    }

    try {
      await onConfirm({
        city: formData.city,
        country: formData.country,
        latitude: weatherData.location.latitude,
        longitude: weatherData.location.longitude,
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add to favorites');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleSubmit();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add to Favorites"
      size="md"
      actions={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            loading={loading}
            icon={FiStar}
          >
            Add Favorite
          </Button>
        </>
      }
    >
      {weatherData && (
        <div className="space-y-4">
          {/* Current Location Info */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FiMapPin className="w-5 h-5 text-primary-600" />
              <p className="font-medium text-primary-900">Current Location</p>
            </div>
            <p className="text-sm text-primary-700">
              {weatherData.location.city}
              {weatherData.location.region && `, ${weatherData.location.region}`}
              {weatherData.location.country && `, ${weatherData.location.country}`}
            </p>
            <p className="text-xs text-primary-600 mt-1">
              📍 {weatherData.location.latitude.toFixed(4)}°,{' '}
              {weatherData.location.longitude.toFixed(4)}°
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <Input
              label="City Name"
              placeholder="Enter city name"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
              error={error && !formData.city ? error : null}
            />

            <Input
              label="Country (Optional)"
              placeholder="Enter country name"
              value={formData.country}
              onChange={(e) => handleChange('country', e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>

          {/* Preview */}
          <div className="bg-dark-50 rounded-lg p-3 mt-4">
            <p className="text-xs text-dark-500 mb-2">Preview:</p>
            <div className="flex items-center gap-2">
              <FiStar className="w-4 h-4 text-warning-500" />
              <Badge variant="primary">
                {formData.city}
                {formData.country && `, ${formData.country}`}
              </Badge>
            </div>
          </div>

          {/* Help Text */}
          <p className="text-xs text-dark-500">
            💡 You can edit the city and country name if needed. The location coordinates
            will be saved automatically.
          </p>

          {/* Error Message */}
          {error && (
            <div className="bg-danger-50 border border-danger-200 rounded-lg p-3">
              <p className="text-sm text-danger-700">{error}</p>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default AddFavoriteModal;
