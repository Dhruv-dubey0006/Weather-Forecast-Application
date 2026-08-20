import mongoose from 'mongoose';

/**
 * FavoriteCity Schema
 * Stores user's favorite city locations for quick access
 *
 * Fields:
 * - city: City name (required, unique per user)
 * - country: Country name (optional)
 * - latitude: Geographic latitude coordinate
 * - longitude: Geographic longitude coordinate
 * - createdAt: Timestamp of when city was added to favorites
 */

const favoriteCitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
      index: true,
    },
    city: {
      type: String,
      required: [true, 'City name is required'],
      trim: true,
      lowercase: true,
      minlength: [2, 'City name must be at least 2 characters long'],
      maxlength: [100, 'City name cannot exceed 100 characters'],
      match: [/^[a-zA-Z\s\-']+$/, 'City name can only contain letters, spaces, hyphens, and apostrophes'],
      index: true,
    },
    country: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: [2, 'Country name must be at least 2 characters long'],
      maxlength: [100, 'Country name cannot exceed 100 characters'],
      match: [/^[a-zA-Z\s\-']+$/, 'Country name can only contain letters, spaces, hyphens, and apostrophes'],
      index: true,
    },
    latitude: {
      type: Number,
      required: [true, 'Latitude is required'],
      min: [-90, 'Latitude must be between -90 and 90'],
      max: [90, 'Latitude must be between -90 and 90'],
    },
    longitude: {
      type: Number,
      required: [true, 'Longitude is required'],
      min: [-180, 'Longitude must be between -180 and 180'],
      max: [180, 'Longitude must be between -180 and 180'],
    },
  },
  {
    timestamps: true,
    collection: 'favorites',
  }
);

/**
 * Index for faster queries
 * Composite index on user, city and country for unique constraint
 * (each user may favorite a given location only once)
 */
favoriteCitySchema.index({ user: 1, city: 1, country: 1 }, { unique: true, sparse: true });

/**
 * Index on coordinates for geo-based queries (future use)
 */
favoriteCitySchema.index({ latitude: 1, longitude: 1 });

/**
 * Pre-save hook to validate coordinates
 */
favoriteCitySchema.pre('save', function (next) {
  // Ensure both lat and lng are provided
  if ((this.latitude === undefined || this.latitude === null) && this.longitude) {
    this.invalidate('latitude', 'Latitude is required when Longitude is provided');
  }
  if ((this.longitude === undefined || this.longitude === null) && this.latitude) {
    this.invalidate('longitude', 'Longitude is required when Latitude is provided');
  }
  next();
});

/**
 * Virtual for display name
 */
favoriteCitySchema.virtual('displayName').get(function () {
  return this.country ? `${this.city}, ${this.country}` : this.city;
});

/**
 * Ensure virtuals are included in toJSON
 */
favoriteCitySchema.set('toJSON', { virtuals: true });

/**
 * Static method to get favorite by city and country for a user
 */
favoriteCitySchema.statics.findByLocation = function (userId, city, country = null) {
  const query = { user: userId, city: city.toLowerCase() };
  if (country) {
    query.country = country.toLowerCase();
  }
  return this.findOne(query);
};

/**
 * Static method to get all favorites for a user sorted by creation date
 */
favoriteCitySchema.statics.getAllFavorites = function (userId) {
  return this.find({ user: userId }).sort({ createdAt: -1 }).lean();
};

/**
 * Static method to check if location exists in a user's favorites
 */
favoriteCitySchema.statics.isFavorite = async function (userId, city, country = null) {
  const query = { user: userId, city: city.toLowerCase() };
  if (country) {
    query.country = country.toLowerCase();
  }
  const favorite = await this.findOne(query);
  return !!favorite;
};

/**
 * Instance method to convert to display object
 */
favoriteCitySchema.methods.toDisplayObject = function () {
  return {
    _id: this._id,
    city: this.city,
    country: this.country,
    latitude: this.latitude,
    longitude: this.longitude,
    displayName: this.displayName,
    createdAt: this.createdAt,
  };
};

const FavoriteCity = mongoose.model('FavoriteCity', favoriteCitySchema);

export default FavoriteCity;
