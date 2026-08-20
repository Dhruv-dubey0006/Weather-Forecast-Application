# Weather API Documentation

Complete API endpoint documentation for the Weather Application backend.

## Base URL

```
http://localhost:3200/api
```

## Health Check

```
GET /health
```

Response:
```json
{
  "status": "ok",
  "message": "Weather API Server is running",
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

## Weather Endpoints

### Get Current Weather

```
GET /weather/current?city=London&country=UK
```

**Parameters**:
- `city` (string, required) - City name
- `country` (string, optional) - Country name

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "location": {
      "city": "London",
      "region": "England",
      "country": "United Kingdom",
      "latitude": 51.5074,
      "longitude": -0.1278,
      "timezone": "Europe/London",
      "localTime": "2024-01-20 14:30"
    },
    "current": {
      "temperature": {
        "celsius": 12.5,
        "fahrenheit": 54.5
      },
      "feelsLike": {
        "celsius": 11.2,
        "fahrenheit": 52.2
      },
      "condition": {
        "text": "Partly cloudy",
        "icon": "https://...",
        "code": 1003
      },
      "humidity": 72,
      "pressure": { "mb": 1013, "in": 29.9 },
      "windSpeed": { "kmh": 15, "mph": 9.3, "ms": 4.2 },
      "windDirection": { "degree": 230, "direction": "SW" },
      "visibility": { "km": 10, "miles": 6.2 },
      "uvIndex": 1.0,
      "cloudPercentage": 50,
      "precipitation": { "mm": 0, "inches": 0 },
      "gust": { "kmh": 25, "mph": 15.5, "ms": 7.0 },
      "airQuality": {
        "pm25": 15.5,
        "pm10": 25.3,
        "o3": 45.2,
        "no2": 42.1,
        "so2": 8.5,
        "co": 325.0,
        "usEpaIndex": 1,
        "gbDefraIndex": 1
      },
      "isDay": true
    },
    "alerts": []
  },
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

**Error Responses**:
- `400 Bad Request` - Missing city parameter
- `404 Not Found` - Location not found
- `503 Service Unavailable` - Weather API unavailable

---

### Get Hourly Forecast

```
GET /weather/hourly?city=London&country=UK
```

**Parameters**: Same as current weather

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "timeEpoch": 1705766400,
      "time": "2024-01-20 14:00",
      "temperature": { "celsius": 12.5, "fahrenheit": 54.5 },
      "feelsLike": { "celsius": 11.2, "fahrenheit": 52.2 },
      "condition": { "text": "Partly cloudy", "icon": "...", "code": 1003 },
      "humidity": 72,
      "windSpeed": { "kmh": 15, "mph": 9.3, "ms": 4.2 },
      "windDirection": { "degree": 230, "direction": "SW" },
      "pressure": { "mb": 1013, "in": 29.9 },
      "precipitation": { "mm": 0, "inches": 0 },
      "precipProbability": 10,
      "visibility": { "km": 10, "miles": 6.2 },
      "uvIndex": 1.0,
      "cloudPercentage": 50,
      "isDay": true
    }
    // ... 23 more hours
  ],
  "count": 24,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get 7-Day Forecast

```
GET /weather/forecast?city=London&country=UK
```

**Parameters**: Same as current weather

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-01-20",
      "dateEpoch": 1705708800,
      "day": {
        "maxTemperature": { "celsius": 15, "fahrenheit": 59 },
        "minTemperature": { "celsius": 8, "fahrenheit": 46.4 },
        "avgTemperature": { "celsius": 11.5, "fahrenheit": 52.7 },
        "condition": {
          "text": "Cloudy",
          "icon": "...",
          "code": 1006
        },
        "maxWindSpeed": { "kmh": 20, "mph": 12.4, "ms": 5.6 },
        "totalPrecipitation": { "mm": 2.5, "inches": 0.10 },
        "avgVisibility": { "km": 10, "miles": 6.2 },
        "avgHumidity": 70,
        "avgPressure": { "mb": 1013, "in": 29.9 },
        "chanceOfRain": 40,
        "chanceOfSnow": 0,
        "uvIndex": 1.5,
        "cloudPercentage": 60
      },
      "astro": {
        "sunrise": "07:15",
        "sunset": "16:45",
        "moonrise": "13:30",
        "moonset": "01:15",
        "moonPhase": "Waxing Crescent",
        "moonIllumination": 25,
        "isMoonUp": true,
        "isSunUp": true
      }
    }
    // ... 6 more days
  ],
  "count": 7,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get Weather by Coordinates

```
GET /weather/location?latitude=51.5074&longitude=-0.1278
```

**Parameters**:
- `latitude` (number, required) - Latitude (-90 to 90)
- `longitude` (number, required) - Longitude (-180 to 180)

**Response**: Same as current weather

---

### Search Locations

```
GET /weather/search?q=London
```

**Parameters**:
- `q` (string, required) - Search query (min 2 characters)

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "London-England-United Kingdom",
      "city": "London",
      "region": "England",
      "country": "United Kingdom",
      "latitude": 51.5074,
      "longitude": -0.1278,
      "url": "https://...",
      "displayName": "London, England, United Kingdom"
    },
    {
      "id": "London-Kentucky-United States",
      "city": "London",
      "region": "Kentucky",
      "country": "United States",
      "latitude": 37.0884,
      "longitude": -84.0621,
      "url": "https://...",
      "displayName": "London, Kentucky, United States"
    }
    // ... more results
  ],
  "count": 2,
  "query": "London",
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get Air Quality

```
GET /weather/air-quality?city=London&country=UK
```

**Parameters**: Same as current weather

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "pm25": 15.5,
    "pm10": 25.3,
    "o3": 45.2,
    "no2": 42.1,
    "so2": 8.5,
    "co": 325.0,
    "usEpaIndex": 1,
    "gbDefraIndex": 1
  },
  "location": "London, UK",
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get Weather Alerts

```
GET /weather/alerts?city=London&country=UK
```

**Parameters**: Same as current weather

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "headline": "Wind Alert",
      "description": "Gusts up to 60 mph expected",
      "effective": "2024-01-20T14:00:00Z",
      "expires": "2024-01-20T20:00:00Z",
      "severity": "Moderate"
    }
  ],
  "count": 1,
  "location": "London, UK",
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

## Favorites Endpoints

### Get All Favorites

```
GET /favorites
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "city": "london",
      "country": "uk",
      "latitude": 51.5074,
      "longitude": -0.1278,
      "displayName": "london, uk",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "count": 1,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get Specific Favorite

```
GET /favorites/:id
```

**Parameters**:
- `id` (string, required) - MongoDB ObjectId

**Response** (200 OK): Single favorite object

---

### Add Favorite

```
POST /favorites
```

**Body**:
```json
{
  "city": "Paris",
  "country": "France",
  "latitude": 48.8566,
  "longitude": 2.3522
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Favorite added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "city": "paris",
    "country": "france",
    "latitude": 48.8566,
    "longitude": 2.3522,
    "displayName": "paris, france",
    "createdAt": "2024-01-20T14:30:00.000Z"
  },
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

**Error Responses**:
- `400 Bad Request` - Missing required fields
- `409 Conflict` - Location already favorited

---

### Check if Favorited

```
GET /favorites/check?city=London&country=UK
```

**Response** (200 OK):
```json
{
  "success": true,
  "isFavorited": true,
  "location": "London, UK",
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Update Favorite

```
PATCH /favorites/:id
```

**Body** (any combination):
```json
{
  "city": "London",
  "country": "United Kingdom",
  "latitude": 51.5074,
  "longitude": -0.1278
}
```

**Response** (200 OK): Updated favorite object

---

### Remove Favorite by ID

```
DELETE /favorites/:id
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Favorite removed successfully",
  "data": { /* deleted favorite */ },
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Remove Favorite by Location

```
DELETE /favorites/location?city=London&country=UK
```

**Response** (200 OK): Deleted favorite object

---

### Get Favorites Count

```
GET /favorites/count
```

**Response** (200 OK):
```json
{
  "success": true,
  "count": 5,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Clear All Favorites

```
DELETE /favorites
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "5 favorites removed",
  "deletedCount": 5,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

## History Endpoints

### Get Search History

```
GET /history?limit=50&skip=0
```

**Parameters**:
- `limit` (number, optional) - Max 100, default 50
- `skip` (number, optional) - Pagination offset, default 0

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "city": "london",
      "country": "uk",
      "displayName": "london, uk",
      "searchedAt": "2024-01-20T14:30:00.000Z"
    }
  ],
  "count": 1,
  "limit": 50,
  "skip": 0,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get Recent Searches

```
GET /history/recent?limit=10
```

**Parameters**:
- `limit` (number, optional) - Max 50, default 10

**Response**: Array of recent search records

---

### Get Unique Searches

```
GET /history/unique?limit=20
```

**Parameters**:
- `limit` (number, optional) - Max 50, default 20

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "city": "london",
      "country": "uk",
      "lastSearched": "2024-01-20T14:30:00.000Z",
      "searchCount": 5
    }
  ],
  "count": 1,
  "limit": 20,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Get Autocomplete History

```
GET /history/autocomplete?prefix=lon
```

**Parameters**:
- `prefix` (string, required) - Min 1 character

**Response**: Array of matching locations from history

---

### Get Search Statistics

```
GET /history/stats
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalSearches": 150,
    "uniqueCities": 25,
    "uniqueCountries": 15,
    "topSearches": [
      {
        "city": "london",
        "country": "uk",
        "displayName": "london, uk",
        "searchCount": 15
      }
    ]
  },
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Add to History

```
POST /history
```

**Body**:
```json
{
  "city": "Tokyo",
  "country": "Japan"
}
```

**Response** (201 Created): Created history record

---

### Delete History Record

```
DELETE /history/:id
```

**Response** (200 OK): Deleted record

---

### Delete Location History

```
DELETE /history/location?city=London&country=UK
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "5 search records removed",
  "deletedCount": 5,
  "location": "London, UK",
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

### Clear All History

```
DELETE /history
```

**Response** (200 OK): Confirmation with count

---

### Delete Old History

```
DELETE /history/cleanup?daysOld=90
```

**Parameters**:
- `daysOld` (number, optional) - Min 1, default 90

**Response** (200 OK): Confirmation with count

---

### Get History Count

```
GET /history/count
```

**Response** (200 OK):
```json
{
  "success": true,
  "count": 150,
  "timestamp": "2024-01-20T14:30:00.000Z"
}
```

---

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "error": {} // Only in development
}
```

**Common Status Codes**:
- `200 OK` - Successful request
- `201 Created` - Resource created
- `400 Bad Request` - Invalid parameters
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate entry
- `429 Too Many Requests` - Rate limited
- `500 Internal Server Error` - Server error
- `503 Service Unavailable` - Weather API unavailable

---

## Rate Limiting

- **General**: 100 requests per 15 minutes
- **Weather**: 30 requests per 10 seconds
- **Search**: 50 requests per 10 minutes

Rate limit info in headers:
```
RateLimit-Limit: 100
RateLimit-Remaining: 95
RateLimit-Reset: 1705766100
```

---

## Caching

Responses are cached for 10 minutes:
- Current weather
- Hourly forecast
- 7-day forecast
- Location search

Cache is automatically managed by the server.

---

## Testing with cURL

### Current Weather
```bash
curl "http://localhost:3200/api/weather/current?city=London&country=UK"
```

### Add Favorite
```bash
curl -X POST http://localhost:3200/api/favorites \
  -H "Content-Type: application/json" \
  -d '{
    "city": "Paris",
    "country": "France",
    "latitude": 48.8566,
    "longitude": 2.3522
  }'
```

### Search History
```bash
curl "http://localhost:3200/api/history/stats"
```

---

## Authentication

**Status**: No authentication required

All endpoints are publicly accessible. Consider adding authentication for production.
