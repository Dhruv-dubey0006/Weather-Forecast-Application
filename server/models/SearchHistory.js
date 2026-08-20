import mongoose from 'mongoose';

/**
 * SearchHistory Schema
 * Tracks all weather searches performed by users
 *
 * Fields:
 * - city: City name that was searched (required)
 * - country: Country name (optional)
 * - searchedAt: Timestamp of when search was performed
 */

const searchHistorySchema = new mongoose.Schema(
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
  },
  {
    timestamps: {
      createdAt: 'searchedAt',
      updatedAt: false, // No updatedAt field needed
    },
    collection: 'searchHistory',
  }
);

/**
 * Index for faster queries
 * Composite index on user, city and country
 */
searchHistorySchema.index({ user: 1, city: 1, country: 1 });

/**
 * Index on timestamp for time-based queries
 */
searchHistorySchema.index({ searchedAt: -1 });

/**
 * TTL (Time To Live) Index
 * Automatically delete records older than 90 days
 * Useful for keeping database clean
 */
searchHistorySchema.index({ searchedAt: 1 }, { expireAfterSeconds: 7776000 }); // 90 days

/**
 * Virtual for display name
 */
searchHistorySchema.virtual('displayName').get(function () {
  return this.country ? `${this.city}, ${this.country}` : this.city;
});

/**
 * Ensure virtuals are included in toJSON
 */
searchHistorySchema.set('toJSON', { virtuals: true });

/**
 * Static method to add search to history
 * Returns the created document
 */
searchHistorySchema.statics.addSearch = async function (userId, city, country = null) {
  try {
    const search = await this.create({
      user: userId,
      city: city.toLowerCase(),
      country: country ? country.toLowerCase() : country,
    });
    return search;
  } catch (error) {
    if (error.name === 'ValidationError') {
      throw new Error(`Validation failed: ${Object.values(error.errors).map((e) => e.message).join(', ')}`);
    }
    throw error;
  }
};

/**
 * Static method to get recent searches for a user
 * Returns last N searches sorted by date
 */
searchHistorySchema.statics.getRecentSearches = function (userId, limit = 10) {
  return this.find({ user: userId }).sort({ searchedAt: -1 }).limit(limit).lean();
};

/**
 * Static method to get unique search locations for a user
 * Returns distinct cities searched, useful for autocomplete
 */
searchHistorySchema.statics.getUniqueSearches = function (userId, limit = 20) {
  return this.aggregate([
    {
      $match: { user: userId },
    },
    {
      $group: {
        _id: {
          city: '$city',
          country: '$country',
        },
        lastSearched: { $max: '$searchedAt' },
        searchCount: { $sum: 1 },
      },
    },
    {
      $sort: { lastSearched: -1 },
    },
    {
      $limit: limit,
    },
    {
      $project: {
        _id: 0,
        city: '$_id.city',
        country: '$_id.country',
        lastSearched: 1,
        searchCount: 1,
      },
    },
  ]);
};

/**
 * Static method to get search statistics
 * Returns analytics about search patterns
 */
searchHistorySchema.statics.getSearchStats = async function (userId) {
  const stats = await this.aggregate([
    {
      $match: { user: userId },
    },
    {
      $facet: {
        totalSearches: [{ $count: 'count' }],
        uniqueLocations: [
          {
            $group: {
              _id: null,
              uniqueCities: { $addToSet: '$city' },
              uniqueCountries: { $addToSet: '$country' },
            },
          },
          {
            $project: {
              uniqueCitiesCount: { $size: '$uniqueCities' },
              uniqueCountriesCount: { $size: '$uniqueCountries' },
            },
          },
        ],
        topSearches: [
          {
            $group: {
              _id: { city: '$city', country: '$country' },
              count: { $sum: 1 },
            },
          },
          {
            $sort: { count: -1 },
          },
          {
            $limit: 5,
          },
        ],
      },
    },
  ]);

  return stats[0];
};

/**
 * Static method to clear old searches
 * Deletes searches older than specified days
 */
searchHistorySchema.statics.clearOldSearches = function (userId, daysOld = 90) {
  const date = new Date();
  date.setDate(date.getDate() - daysOld);
  return this.deleteMany({ user: userId, searchedAt: { $lt: date } });
};

/**
 * Static method to delete all history for a location for a user
 */
searchHistorySchema.statics.deleteLocationHistory = function (userId, city, country = null) {
  const query = { user: userId, city: city.toLowerCase() };
  if (country) {
    query.country = country.toLowerCase();
  }
  return this.deleteMany(query);
};

/**
 * Instance method to convert to display object
 */
searchHistorySchema.methods.toDisplayObject = function () {
  return {
    _id: this._id,
    city: this.city,
    country: this.country,
    displayName: this.displayName,
    searchedAt: this.searchedAt,
  };
};

const SearchHistory = mongoose.model('SearchHistory', searchHistorySchema);

export default SearchHistory;
