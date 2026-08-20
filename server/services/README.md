# API Services

Business logic layer for the Weather API. Services handle API calls, data formatting, database operations, and caching.

## Services Overview

### 1. Weather Service (`weatherService.js`)

Integrates with WeatherAPI.com to fetch weather data.

#### Functions

##### `getCurrentWeather(city, country)`

Get current weather for a location.

**Parameters**:
- `city` (string, required) - City name
- `country` (string, optional) - Country name

**Returns**: Current weather object with formatted data

**Example**:
```javascript
import { getCurrentWeather } from './services/weatherService.js';

const weather = await getCurrentWeather('London', 'UK');
console.log(weather);
// {
//   location: { city, region, country, latitude, longitude, ... },
//   current: {
//     temperature: { celsius: 15.5, fahrenheit: 59.9 },
//     feelsLike: { celsius: 14, fahrenheit: 57.2 },
//     condition: { text, icon, code },
//     humidity: 72,
//     windSpeed: { kmh: 15, mph: 9.3, ms: 4.2 },
//     airQuality: { pm25, pm10, o3, no2, so2, co, ... },
//     ...
//   }
// }
```

##### `getHourlyForecast(city, country)`

Get 24-hour hourly forecast.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Array of hourly forecast objects

**Example**:
```javascript
const hourly = await getHourlyForecast('Paris', 'France');
// Array with 24 objects, each containing:
// {
//   time: "2024-01-20 14:00",
//   temperature: { celsius: 12, fahrenheit: 53.6 },
//   condition: { text, icon, code },
//   humidity: 65,
//   precipProbability: 20,
//   ...
// }
```

##### `getForecast(city, country)`

Get 7-day weather forecast.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Array of 7-day forecast objects

**Example**:
```javascript
const forecast = await getForecast('Berlin', 'Germany');
// Array with 7 objects:
// {
//   date: "2024-01-20",
//   day: {
//     maxTemperature: { celsius: 15, fahrenheit: 59 },
//     minTemperature: { celsius: 8, fahrenheit: 46.4 },
//     condition: { text, icon, code },
//     chanceOfRain: 40,
//     ...
//   },
//   astro: {
//     sunrise: "07:15",
//     sunset: "16:45",
//     moonPhase: "Waxing Crescent",
//     ...
//   }
// }
```

##### `searchLocation(query)`

Search for locations by name (autocomplete).

**Parameters**:
- `query` (string, required) - Minimum 2 characters

**Returns**: Array of matching locations

**Example**:
```javascript
const locations = await searchLocation('New');
// [
//   {
//     id: "New York-New York-United States",
//     city: "New York",
//     region: "New York",
//     country: "United States",
//     latitude: 40.7128,
//     longitude: -74.006,
//     displayName: "New York, New York, United States"
//   },
//   ...
// ]
```

##### `getWeatherByCoordinates(latitude, longitude)`

Get current weather by geographic coordinates.

**Parameters**:
- `latitude` (number, required)
- `longitude` (number, required)

**Returns**: Current weather object

**Example**:
```javascript
const weather = await getWeatherByCoordinates(51.5074, -0.1278); // London
```

##### `getAirQuality(city, country)`

Get air quality data for a location.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Air quality object with PM2.5, PM10, O3, NO2, SO2, CO indices

**Example**:
```javascript
const aq = await getAirQuality('Tokyo', 'Japan');
// {
//   pm25: 35.5,
//   pm10: 45.2,
//   o3: 28.4,
//   no2: 42.1,
//   so2: 8.5,
//   co: 325.0,
//   usEpaIndex: 2,
//   gbDefraIndex: 3
// }
```

##### `getAlerts(city, country)`

Get weather alerts for a location.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Array of weather alert objects

**Caching**: All weather functions cache responses for 10 minutes (configurable via `CACHE_TTL`)

---

### 2. Favorite Service (`favoriteService.js`)

Manages favorite cities in the database.

#### Functions

##### `addFavorite(data)`

Add a city to favorites.

**Parameters**:
```javascript
{
  city: string,      // Required
  country: string,   // Optional
  latitude: number,  // Required
  longitude: number  // Required
}
```

**Returns**: Favorite object

**Example**:
```javascript
const favorite = await addFavorite({
  city: 'Sydney',
  country: 'Australia',
  latitude: -33.8688,
  longitude: 151.2093
});
```

##### `getAllFavorites()`

Get all favorite cities.

**Returns**: Array of favorite objects sorted by creation date

**Example**:
```javascript
const favorites = await getAllFavorites();
// [
//   {
//     _id: "...",
//     city: "london",
//     country: "uk",
//     latitude: 51.5074,
//     longitude: -0.1278,
//     displayName: "london, uk",
//     createdAt: "2024-01-15T10:30:00Z"
//   }
// ]
```

##### `getFavoriteById(id)`

Get a specific favorite by ID.

**Parameters**:
- `id` (string, required) - MongoDB ID

**Returns**: Favorite object or 404 error

##### `isFavorited(city, country)`

Check if a location is favorited.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Boolean

##### `removeFavorite(id)`

Remove a favorite by ID.

**Parameters**:
- `id` (string, required)

**Returns**: Deleted favorite object

##### `removeFavoriteByLocation(city, country)`

Remove a favorite by city and country.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Deleted favorite object

##### `updateFavorite(id, updates)`

Update a favorite's properties.

**Parameters**:
- `id` (string, required)
- `updates` (object) - Fields to update

**Example**:
```javascript
const updated = await updateFavorite(id, {
  country: 'United Kingdom'
});
```

##### `clearAllFavorites()`

Delete all favorites.

**Returns**: Count of deleted records

##### `countFavorites()`

Get total number of favorites.

**Returns**: Number

---

### 3. History Service (`historyService.js`)

Manages search history in the database.

#### Functions

##### `addToHistory(data)`

Add a search to history.

**Parameters**:
```javascript
{
  city: string,     // Required
  country: string   // Optional
}
```

**Returns**: Search history record

**Example**:
```javascript
await addToHistory({
  city: 'Tokyo',
  country: 'Japan'
});
```

##### `getHistory(limit, skip)`

Get search history with pagination.

**Parameters**:
- `limit` (number, optional) - Default: 50
- `skip` (number, optional) - Default: 0

**Returns**: Array of history records

##### `getRecentSearches(limit)`

Get recent searches.

**Parameters**:
- `limit` (number, optional) - Default: 10

**Returns**: Array of recent search records

##### `getUniqueSearches(limit)`

Get distinct/unique searches with statistics.

**Parameters**:
- `limit` (number, optional) - Default: 20

**Returns**: Array of unique searches with search counts

**Example**:
```javascript
const unique = await getUniqueSearches();
// [
//   {
//     city: "london",
//     country: "uk",
//     lastSearched: "2024-01-20T14:30:00Z",
//     searchCount: 5
//   }
// ]
```

##### `getAutocompleteHistory(prefix)`

Get history for autocomplete suggestions.

**Parameters**:
- `prefix` (string, required) - Minimum 1 character

**Returns**: Array of matching history records

**Example**:
```javascript
const suggestions = await getAutocompleteHistory('lon');
// Returns matches like "London", "Londonderry", etc.
```

##### `getSearchStats()`

Get search statistics and analytics.

**Returns**: Stats object with total, unique counts, top searches

**Example**:
```javascript
const stats = await getSearchStats();
// {
//   totalSearches: 150,
//   uniqueCities: 25,
//   uniqueCountries: 15,
//   topSearches: [
//     { city, country, displayName, searchCount },
//     ...
//   ]
// }
```

##### `deleteHistoryRecord(id)`

Delete a specific history record.

**Parameters**:
- `id` (string, required)

**Returns**: Deleted record

##### `deleteLocationHistory(city, country)`

Delete all history for a location.

**Parameters**:
- `city` (string, required)
- `country` (string, optional)

**Returns**: Count of deleted records

##### `clearAllHistory()`

Delete all search history.

**Returns**: Count of deleted records

##### `deleteOldHistory(daysOld)`

Delete records older than specified days.

**Parameters**:
- `daysOld` (number, optional) - Default: 90

**Returns**: Count of deleted records

##### `countHistory()`

Get total history record count.

**Returns**: Number

---

## Error Handling

All services throw errors with consistent format:

```javascript
{
  statusCode: 400|404|500,
  message: "Error description",
  context: "functionName"
}
```

**Common Status Codes**:
- `400` - Bad request (validation)
- `404` - Not found
- `409` - Conflict (duplicate entry)
- `500` - Server error

**Example Error Handling**:
```javascript
try {
  const weather = await getCurrentWeather('InvalidCity!!');
} catch (error) {
  console.error(error.message); // "Invalid location..."
  console.error(error.statusCode); // 400
}
```

---

## Response Formatting

### Temperature Format
```javascript
{ celsius: 15.5, fahrenheit: 59.9 }
```

### Wind Speed Format
```javascript
{ kmh: 15, mph: 9.3, ms: 4.2 }
```

### Precipitation Format
```javascript
{ mm: 2.5, inches: 0.10 }
```

### Display Names
- Single: "London"
- With country: "London, UK"

---

## Caching Strategy

**Weather Service**: 10 minutes (600 seconds)
- Current weather
- Hourly forecast
- 7-day forecast
- Location search

**Cache Keys**:
```javascript
weather:current:london:uk
weather:hourly:london:uk
weather:forecast:london:uk
weather:search:london
weather:coords:51.51:-0.13
```

**Manual Cache Control**:
```javascript
import CacheManager from '../cache/cacheManager.js';

// Clear specific cache
CacheManager.delete('weather:current:london:uk');

// Clear all cache
CacheManager.clear();

// Check cache
const cached = CacheManager.has('weather:current:london:uk');
```

---

## Usage in Controllers

```javascript
import * as weatherService from '../services/weatherService.js';
import * as favoriteService from '../services/favoriteService.js';
import * as historyService from '../services/historyService.js';

export const getWeatherController = async (req, res, next) => {
  try {
    const { city, country } = req.query;
    
    // Get weather
    const weather = await weatherService.getCurrentWeather(city, country);
    
    // Add to history
    await historyService.addToHistory({ city, country });
    
    res.json({
      success: true,
      data: weather
    });
  } catch (error) {
    next(error);
  }
};
```

---

## Best Practices

1. **Always use try-catch** - All services throw errors
2. **Check parameters** - Validate before calling services
3. **Handle cache** - Services cache automatically
4. **Log operations** - All services log important actions
5. **Use display names** - For API responses
6. **Batch operations** - Use getUniqueSearches for analytics
7. **Auto-cleanup** - SearchHistory auto-deletes after 90 days

---

## Testing Services

```bash
# Test weather service
import { getCurrentWeather } from './services/weatherService.js';
const data = await getCurrentWeather('London', 'UK');
console.log(data);

# Test favorites
import { addFavorite, getAllFavorites } from './services/favoriteService.js';
await addFavorite({ city: 'Paris', country: 'France', latitude: 48.86, longitude: 2.35 });
const fav = await getAllFavorites();
```
