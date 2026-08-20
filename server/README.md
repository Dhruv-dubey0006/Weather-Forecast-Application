# Weather API Server

Production-ready Express.js backend for the Weather Forecast Application.

## Features

- ✅ RESTful API endpoints
- ✅ MongoDB integration with Mongoose
- ✅ Security headers with Helmet
- ✅ CORS protection
- ✅ Request logging with Morgan
- ✅ API response caching (10 minutes)
- ✅ Rate limiting
- ✅ Input validation
- ✅ Error handling
- ✅ Environment variable management

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Helmet** - Security headers
- **Morgan** - HTTP logging
- **CORS** - Cross-Origin Resource Sharing
- **express-validator** - Input validation
- **node-cache** - In-memory caching
- **axios** - HTTP client

## Installation

### Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- MongoDB Atlas account (for cloud database)

### Steps

1. Install dependencies:

```bash
cd server
npm install
```

2. Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:

```env
PORT=3200
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/weather-app
WEATHER_API_KEY=20250c24306c4e7788c70427262107
CORS_ORIGIN=http://localhost:5173
```

4. Start the server:

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3200`

## Project Structure

```
server/
├── config/              # Configuration files
│   └── database.js      # MongoDB connection
├── models/              # Mongoose schemas
├── controllers/         # Route handlers
├── routes/              # API route definitions
├── services/            # Business logic
├── validators/          # Input validation
├── middlewares/         # Express middlewares
├── cache/              # Caching logic
├── utils/              # Utilities and constants
├── .env                # Environment variables (don't commit)
├── .env.example        # Environment template
├── server.js           # Application entry point
└── package.json        # Dependencies
```

## API Endpoints

### Health Check

```
GET /api/health
```

Response:

```json
{
  "status": "ok",
  "message": "Weather API Server is running",
  "timestamp": "2024-01-26T12:00:00.000Z"
}
```

### Weather Endpoints (To be implemented)

```
GET /api/weather/current
GET /api/weather/hourly
GET /api/weather/forecast
GET /api/weather/location
GET /api/weather/air-quality
```

### Favorites Endpoints (To be implemented)

```
GET /api/favorites
POST /api/favorites
DELETE /api/favorites/:id
```

### History Endpoints (To be implemented)

```
GET /api/history
POST /api/history
DELETE /api/history/:id
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3200 |
| `NODE_ENV` | Environment mode | development |
| `MONGODB_URI` | MongoDB connection string | (required) |
| `WEATHER_API_KEY` | WeatherAPI.com API key | (required) |
| `WEATHER_API_BASE_URL` | Weather API base URL | https://api.weatherapi.com/v1 |
| `CORS_ORIGIN` | CORS allowed origins | http://localhost:5173 |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | 900000 |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |
| `CACHE_TTL` | Cache TTL (seconds) | 600 |
| `LOG_LEVEL` | Logging level | debug |

## Scripts

```bash
# Development mode (auto-reload with nodemon)
npm run dev

# Production mode
npm start

# Run tests
npm test

# Lint code
npm run lint
```

## Middleware Stack

1. **Helmet** - Security headers
2. **CORS** - Cross-origin requests
3. **Express JSON** - Parse JSON bodies
4. **Compression** - Response compression
5. **Morgan** - HTTP logging
6. **Rate Limiter** - Request rate limiting
7**Express Validator** - Input validation

## Error Handling

All errors are caught and returned as JSON responses:

```json
{
  "success": false,
  "message": "Error message",
  "error": {} // Only in development
}
```

## Caching

API responses are cached in-memory for 10 minutes (configurable via `CACHE_TTL`).

Cache implementation uses the `node-cache` library and can be accessed via:

```javascript
import CacheManager from './cache/cacheManager.js';

// Set cache
CacheManager.set('key', value);

// Get cache
CacheManager.get('key');

// Delete cache
CacheManager.delete('key');
```

## Security

- ✅ Helmet security headers
- ✅ CORS protection
- ✅ Input validation
- ✅ Rate limiting
- ✅ Environment variable protection (no hardcoded secrets)

## Database

### Collections

#### FavoriteCity

```javascript
{
  _id: ObjectId,
  city: String,
  country: String,
  latitude: Number,
  longitude: Number,
  createdAt: Date
}
```

#### SearchHistory

```javascript
{
  _id: ObjectId,
  city: String,
  country: String,
  searchedAt: Date
}
```

## Deployment

### Render

1. Push code to GitHub
2. Connect GitHub repository to Render
3. Set environment variables
4. Deploy

### Environment Variables (Production)

Remember to set these on your deployment platform:

- `MONGODB_URI` - Production MongoDB connection
- `WEATHER_API_KEY` - API key
- `NODE_ENV` - production
- `CORS_ORIGIN` - Production frontend URL

## Development Tips

1. Use `npm run dev` during development for auto-reload
2. Check `.env.example` for required variables
3. MongoDB Atlas is recommended for cloud database
4. Monitor rate limiting to avoid API quota issues
5. Use Morgan logs to track requests

## License

MIT
