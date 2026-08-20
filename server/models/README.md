# Database Models

Mongoose schemas for MongoDB collections in the Weather Application.

## FavoriteCity Model

Stores user's favorite city locations for quick access.

### Schema

```javascript
{
  city: String,           // Required, lowercase, trimmed, indexed
  country: String,        // Optional, lowercase, trimmed
  latitude: Number,       // Required, -90 to 90
  longitude: Number,      // Required, -180 to 180
  createdAt: Date        // Auto-generated timestamp
}
```

### Validation

- **city**: 2-100 chars, alphanumeric + spaces, hyphens, apostrophes
- **country**: 2-100 chars, same pattern as city
- **latitude**: -90 to 90
- **longitude**: -180 to 180

### Indexes

1. **Composite unique index** on `city` + `country`
   - Ensures no duplicate favorites
   - Allows sparse index (country can be null)

2. **Geo index** on `latitude` + `longitude`
   - Enables future geo-based queries

### Usage

```javascript
import FavoriteCity from './models/FavoriteCity.js';

// Create a favorite
const favorite = await FavoriteCity.create({
  city: 'New York',
  country: 'USA',
  latitude: 40.7128,
  longitude: -74.0060
});

// Find by location
const fav = await FavoriteCity.findByLocation('New York', 'USA');

// Get all favorites
const allFavs = await FavoriteCity.getAllFavorites();

// Check if favorite exists
const exists = await FavoriteCity.isFavorite('New York', 'USA');

// Delete a favorite
await FavoriteCity.deleteOne({ _id: favoriteId });

// Update a favorite
await FavoriteCity.updateOne(
  { _id: favoriteId },
  { country: 'United States' }
);
```

### Methods

#### Static Methods

- `findByLocation(city, country)` - Find favorite by city and country
- `getAllFavorites()` - Get all favorites sorted by creation date
- `isFavorite(city, country)` - Check if location is favorited

#### Instance Methods

- `toDisplayObject()` - Convert to display-friendly format

### Example Response

```json
{
  "_id": "65a5f3b2c1d2e3f4g5h6i7j8",
  "city": "new york",
  "country": "usa",
  "latitude": 40.7128,
  "longitude": -74.0060,
  "displayName": "New York, USA",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

## SearchHistory Model

Tracks all weather searches performed by users for history and analytics.

### Schema

```javascript
{
  city: String,         // Required, lowercase, trimmed, indexed
  country: String,      // Optional, lowercase, trimmed
  searchedAt: Date     // Auto-generated timestamp
}
```

### Validation

Same as FavoriteCity (city and country validation rules apply)

### Indexes

1. **Composite index** on `city` + `country`
   - Fast lookup of search records

2. **Timestamp index** on `searchedAt`
   - Enables time-based queries

3. **TTL index** on `searchedAt` (90 days)
   - Automatically deletes old records after 90 days
   - Reduces database size over time

### Usage

```javascript
import SearchHistory from './models/SearchHistory.js';

// Add search to history
const search = await SearchHistory.addSearch('London', 'UK');

// Get recent searches (last 10)
const recent = await SearchHistory.getRecentSearches(10);

// Get unique searches with stats
const unique = await SearchHistory.getUniqueSearches(20);

// Get search statistics
const stats = await SearchHistory.getSearchStats();

// Clear old searches (older than 90 days)
await SearchHistory.clearOldSearches(90);

// Delete all history for a location
await SearchHistory.deleteLocationHistory('Paris', 'France');

// Delete a specific search
await SearchHistory.deleteOne({ _id: searchId });

// Clear all history
await SearchHistory.deleteMany({});
```

### Methods

#### Static Methods

- `addSearch(city, country)` - Add search to history
- `getRecentSearches(limit)` - Get recent searches (default: 10)
- `getUniqueSearches(limit)` - Get distinct locations with stats (default: 20)
- `getSearchStats()` - Get search analytics/statistics
- `clearOldSearches(daysOld)` - Delete old searches (default: 90 days)
- `deleteLocationHistory(city, country)` - Delete all history for location

#### Instance Methods

- `toDisplayObject()` - Convert to display-friendly format

### Example Responses

**Recent Search**

```json
{
  "_id": "65a5f3b2c1d2e3f4g5h6i7j8",
  "city": "london",
  "country": "uk",
  "displayName": "London, UK",
  "searchedAt": "2024-01-20T14:30:00.000Z"
}
```

**Unique Searches with Stats**

```json
[
  {
    "city": "london",
    "country": "uk",
    "lastSearched": "2024-01-20T14:30:00.000Z",
    "searchCount": 5
  },
  {
    "city": "paris",
    "country": "france",
    "lastSearched": "2024-01-19T10:15:00.000Z",
    "searchCount": 3
  }
]
```

**Search Statistics**

```json
{
  "totalSearches": [{ "count": 100 }],
  "uniqueLocations": [
    {
      "uniqueCitiesCount": 25,
      "uniqueCountriesCount": 15
    }
  ],
  "topSearches": [
    {
      "_id": { "city": "london", "country": "uk" },
      "count": 15
    }
  ]
}
```

---

## Connection Setup

Ensure database is initialized in server.js:

```javascript
import { connectDatabase } from './config/database.js';

// In server startup
connectDatabase();
```

## Best Practices

1. **Always lowercase city/country names** - Schema enforces this in validators
2. **Use static methods** - They handle validation and error handling
3. **Handle duplicates** - FavoriteCity has unique constraints
4. **Auto-cleanup** - SearchHistory auto-deletes after 90 days via TTL
5. **Use toDisplayObject()** - For API responses to client

## Data Validation

Both models validate:

- ✅ Required fields presence
- ✅ String length (min/max)
- ✅ Character patterns (alphanumeric + special chars)
- ✅ Numeric ranges (coordinates)
- ✅ Duplicate entries (FavoriteCity)

## Performance Considerations

1. **Indexes speed up queries** - Especially for search operations
2. **Lean queries** - Use `.lean()` when you don't need full documents
3. **Aggregation pipeline** - For complex analytics (getSearchStats)
4. **TTL Index** - Automatically cleans up old SearchHistory data
5. **Sparse unique index** - Allows multiple null values in country field

## Migration & Backup

### Create Backup

```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/weather-app" \
  --out ./backup
```

### Restore Backup

```bash
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/weather-app" \
  ./backup/weather-app
```
