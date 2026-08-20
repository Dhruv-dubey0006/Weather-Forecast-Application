# Weather Forecast Application - Frontend

Modern React 19 frontend for the Weather Forecast Application with Vite, Tailwind CSS, Redux Toolkit, and responsive design.

## Features

- ⚡ **Vite** - Ultra-fast build tool and development server
- ⚛️ **React 19** - Latest React with hooks and concurrent features
- 🎨 **Tailwind CSS** - Utility-first CSS framework with custom design tokens
- 📊 **Redux Toolkit** - State management with simplified boilerplate
- 🗺️ **React Leaflet** - Interactive maps with OpenStreetMap
- 📈 **Recharts** - Beautiful charts and graphs
- 🎭 **Framer Motion** - Smooth animations and transitions
- 📱 **Responsive Design** - Mobile-first, fully responsive UI
- 🎯 **React Router** - Client-side routing with lazy loading
- 🔄 **Axios** - HTTP client with interceptors
- ✅ **React Hook Form** - Efficient form handling
- 🌙 **Dark Mode** - Built-in light/dark theme support

## Tech Stack

### Core
- React 19
- Vite 5
- React Router DOM 6

### State Management
- Redux Toolkit
- React-Redux

### UI & Styling
- Tailwind CSS 3
- Framer Motion
- React Icons

### Data Visualization
- Recharts
- React Leaflet
- Leaflet

### Forms & HTTP
- React Hook Form
- Axios

## Installation

### Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher

### Steps

1. Install dependencies:

```bash
cd client
npm install
```

2. Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:

```env
VITE_API_URL=http://localhost:3200/api
VITE_APP_NAME=Weather Forecast
```

4. Start development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Project Structure

```
client/
├── src/
│   ├── assets/                 # Images, icons
│   │   ├── images/
│   │   └── icons/
│   ├── components/             # React components
│   │   ├── Common/            # Reusable components
│   │   ├── Weather/           # Weather-specific
│   │   ├── Forecast/          # Forecast components
│   │   └── UI/                # UI components
│   ├── layouts/                # Layout components
│   │   └── MainLayout.jsx
│   ├── pages/                  # Page components
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── Error.jsx
│   ├── redux/                  # Redux store
│   │   ├── slices/
│   │   │   ├── weatherSlice.js
│   │   │   ├── favoriteSlice.js
│   │   │   ├── historySlice.js
│   │   │   ├── themeSlice.js
│   │   │   └── uiSlice.js
│   │   ├── store.js
│   │   └── hooks.js
│   ├── services/               # API services
│   │   └── api.js
│   ├── routes/                 # Route definitions
│   │   └── index.jsx
│   ├── hooks/                  # Custom hooks
│   │   ├── useWeather.js
│   │   ├── useLocation.js
│   │   └── useTheme.js
│   ├── utils/                  # Utilities
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── styles/                 # Global styles
│   │   └── globals.css
│   ├── App.jsx                 # Main App component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global CSS
├── public/                     # Static files
├── .env                        # Environment variables
├── .env.example                # Environment template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── eslint.config.js            # ESLint configuration
├── package.json
└── index.html                  # HTML entry point
```

## Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | http://localhost:3200/api |
| `VITE_APP_NAME` | Application name | Weather Forecast |
| `VITE_APP_VERSION` | App version | 1.0.0 |
| `VITE_MAP_TILE_URL` | Map tile provider URL | https://tile.openstreetmap.org/{z}/{x}/{y}.png |
| `VITE_ENABLE_ANALYTICS` | Enable analytics | false |
| `VITE_ENABLE_PWA` | Enable PWA features | false |

## Redux Store Structure

### Weather State
```javascript
{
  current: WeatherObject | null,
  hourly: Array<HourlyForecast>,
  forecast: Array<DailyForecast>,
  location: LocationObject | null,
  loading: boolean,
  error: string | null,
  lastUpdated: string,
  searchQuery: string,
}
```

### Favorites State
```javascript
{
  list: Array<FavoriteCity>,
  loading: boolean,
  error: string | null,
}
```

### History State
```javascript
{
  list: Array<SearchRecord>,
  recent: Array<SearchRecord>,
  unique: Array<UniqueSearch>,
  stats: StatsObject | null,
  loading: boolean,
  error: string | null,
}
```

### Theme State
```javascript
{
  mode: 'light' | 'dark' | 'system',
  isDark: boolean,
}
```

### UI State
```javascript
{
  toasts: Array<Toast>,
  modals: Object<string, boolean>,
  isLoading: boolean,
  notifications: Array<Notification>,
}
```

## Redux Hooks

```javascript
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  useWeather,
  useCurrentWeather,
  useFavorites,
  useHistory,
  useTheme,
} from '@/redux/hooks';

// Usage
const dispatch = useAppDispatch();
const weather = useCurrentWeather();
const favorites = useAllFavorites();
const isDark = useIsDarkMode();
```

## API Services

All API calls are centralized in `src/services/api.js`:

```javascript
import {
  getCurrentWeather,
  getFavorites,
  getHistory,
  addFavorite,
} from '@/services/api';

// Usage
const weather = await getCurrentWeather('London', 'UK');
```

## Color Palette

- **Primary**: `#2563eb` (Blue)
- **Secondary**: `#38bdf8` (Light Blue)
- **Accent**: `#14b8a6` (Teal)
- **Success**: `#22c55e` (Green)
- **Warning**: `#f59e0b` (Amber)
- **Danger**: `#ef4444` (Red)
- **Dark**: `#0f172a` (Dark Blue)
- **Light**: `#f8fafc` (Off White)

## Responsive Breakpoints

- **xs**: 0px (Mobile)
- **sm**: 640px (Small Mobile)
- **md**: 768px (Tablet)
- **lg**: 1024px (Desktop)
- **xl**: 1280px (Large Desktop)
- **2xl**: 1536px (Wide Desktop)

## Development

### Hot Module Replacement (HMR)

Vite supports HMR out of the box. Changes to components are reflected instantly.

### Proxy Configuration

API requests to `/api` are proxied to `http://localhost:3200` (configured in `vite.config.js`).

### Build Analysis

```bash
# Install analyzer
npm install -D rollup-plugin-visualizer

# Analyze bundle
npm run build
npm run analyze
```

## Testing

Testing setup (to be added):
- Vitest for unit tests
- React Testing Library for component tests
- Cypress for E2E tests

## Performance Tips

1. Use `React.memo` for components that don't need frequent re-renders
2. Use `useMemo` and `useCallback` for expensive computations
3. Code splitting is automatic with Vite
4. Lazy load routes with `React.lazy()` and `Suspense`
5. Image optimization with next-gen formats
6. Virtual scrolling for long lists

## Troubleshooting

### Port 5173 already in use

```bash
# Use a different port
npm run dev -- --port 3000
```

### CORS errors

Make sure the backend is running on `http://localhost:3200` or update `VITE_API_URL`.

### Import path errors

Use path aliases defined in `vite.config.js`:
- `@` - src directory
- `@components` - src/components
- `@pages` - src/pages
- etc.

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Set `VITE_API_URL` environment variable
4. Deploy

### Deploy to Other Platforms

The `dist` directory is a static site that can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make changes
3. Run linting and formatting
4. Submit pull request

## License

MIT
