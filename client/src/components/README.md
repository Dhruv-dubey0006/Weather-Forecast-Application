# Components Documentation

Production-ready, reusable React components for the Weather Application.

## Component Structure

```
components/
├── Common/           # Base components used across the app
│   ├── Button.jsx    # CTA button with variants and sizes
│   ├── Card.jsx      # Content container with optional header/footer
│   ├── Badge.jsx     # Small label/tag component
│   ├── Input.jsx     # Text input with label and error handling
│   ├── Modal.jsx     # Dialog modal with backdrop
│   └── index.js
├── Weather/          # Weather-specific components
│   ├── WeatherIcon.jsx      # Weather condition icon display
│   ├── CurrentWeather.jsx   # Current weather card
│   ├── AirQuality.jsx       # Air quality display
│   └── index.js
├── Forecast/         # Forecast components (to be created)
│   ├── HourlyForecast.jsx
│   ├── WeeklyForecast.jsx
│   └── index.js
├── UI/               # UI components
│   ├── Skeleton.jsx   # Loading skeletons
│   ├── Spinner.jsx    # Loading spinner
│   ├── Toast.jsx      # Toast notifications
│   ├── Navbar.jsx     # Navigation bar
│   └── index.js
└── README.md         # This file
```

---

## Common Components

### Button

Reusable button with multiple variants and sizes.

**Props:**
```javascript
{
  children: ReactNode,           // Button text
  variant: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'success',
  size: 'sm' | 'md' | 'lg' | 'xl',
  fullWidth: boolean,
  disabled: boolean,
  loading: boolean,
  icon: ReactComponent,          // Icon component
  iconPosition: 'left' | 'right',
  type: 'button' | 'submit' | 'reset',
  onClick: function,
}
```

**Example:**
```jsx
<Button variant="primary" size="lg" icon={FiSearch} iconPosition="left">
  Search Weather
</Button>

<Button variant="danger" loading>
  Deleting...
</Button>
```

---

### Card

Flexible container for content with optional header and footer.

**Props:**
```javascript
{
  children: ReactNode,
  header: ReactNode,             // Custom header content
  footer: ReactNode,             // Custom footer content
  title: string,                 // Card title
  subtitle: string,              // Card subtitle
  icon: ReactComponent,          // Title icon
  hoverable: boolean,            // Add hover effects
  glass: boolean,                // Use glass morphism style
  padding: 'sm' | 'md' | 'lg',
  className: string,
}
```

**Example:**
```jsx
<Card title="Weather Highlights" icon={FiActivity} glass>
  <div>Temperature: 25°C</div>
</Card>

<Card hoverable className="cursor-pointer">
  Clickable content
</Card>
```

---

### Badge

Small label/tag component for status and categories.

**Props:**
```javascript
{
  children: ReactNode,
  variant: 'default' | 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'primary-solid' | 'success-solid' | 'danger-solid',
  size: 'sm' | 'md' | 'lg',
  icon: ReactComponent,
  className: string,
}
```

**Example:**
```jsx
<Badge variant="success-solid">Good</Badge>
<Badge variant="warning" icon={FiAlertCircle}>Warning</Badge>
<Badge variant="danger" size="lg">Critical</Badge>
```

---

### Input

Text input with label, error handling, and icons.

**Props:**
```javascript
{
  label: string,
  error: string,                 // Error message
  hint: string,                  // Helper text
  icon: ReactComponent,          // Input icon
  iconPosition: 'left' | 'right',
  type: string,                  // HTML input type
  size: 'sm' | 'md' | 'lg',
  fullWidth: boolean,
  disabled: boolean,
  placeholder: string,
  value: string,
  onChange: function,
}
```

**Example:**
```jsx
<Input
  label="Search City"
  placeholder="Enter city name"
  icon={FiSearch}
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  error={searchError}
  hint="Type at least 2 characters"
/>
```

---

### Modal

Dialog modal with backdrop, title, and actions.

**Props:**
```javascript
{
  isOpen: boolean,
  onClose: function,
  title: string,
  children: ReactNode,
  footer: ReactNode,             // Custom footer
  actions: ReactNode,            // Action buttons
  size: 'sm' | 'md' | 'lg' | 'xl' | '2xl',
  closeOnOverlay: boolean,       // Close on background click
  closeButton: boolean,          // Show close X button
}
```

**Example:**
```jsx
<Modal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  title="Add to Favorites"
  actions={
    <>
      <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
      <Button variant="primary" onClick={handleAdd}>Add</Button>
    </>
  }
>
  <p>Add this city to your favorites?</p>
</Modal>
```

---

## Weather Components

### WeatherIcon

Display weather condition icons with optional animations.

**Props:**
```javascript
{
  icon: string,                  // Icon URL
  code: number,                  // Weather code for fallback
  isDay: boolean,                // Day or night
  size: 'sm' | 'md' | 'lg' | 'xl',
  animated: boolean,             // Pulse animation
  className: string,
}
```

**Example:**
```jsx
<WeatherIcon
  icon={weatherData.condition.icon}
  code={weatherData.condition.code}
  isDay={weatherData.isDay}
  size="lg"
  animated
/>
```

---

### CurrentWeather

Display current weather conditions with all metrics.

**Props:**
```javascript
{
  weather: {
    location: { city, region, country, latitude, longitude },
    current: { temperature, feelsLike, condition, humidity, ... }
  },
  loading: boolean,
}
```

**Example:**
```jsx
<CurrentWeather
  weather={weatherData}
  loading={isLoading}
/>
```

---

### AirQuality

Display air quality index and pollution levels.

**Props:**
```javascript
{
  data: {
    pm25: number,
    pm10: number,
    o3: number,
    no2: number,
    so2: number,
    co: number,
    usEpaIndex: number,
    gbDefraIndex: number,
  },
  loading: boolean,
}
```

**Example:**
```jsx
<AirQuality
  data={currentWeather.airQuality}
  loading={isLoading}
/>
```

---

## UI Components

### Skeleton

Loading placeholder skeletons.

**Variants:**
```jsx
<Skeleton />                          // Basic skeleton
<SkeletonText lines={3} />           // Text skeleton
<SkeletonAvatar size="lg" />         // Avatar skeleton
<SkeletonCard />                     // Card skeleton
<SkeletonWeatherCard />              // Weather card skeleton
<SkeletonGrid columns={3} count={6} /> // Grid of skeletons
```

---

### Spinner

Loading spinner indicator.

**Props:**
```javascript
{
  size: 'sm' | 'md' | 'lg' | 'xl',
  variant: 'primary' | 'secondary' | 'white' | 'dark',
}
```

**Variants:**
```jsx
<Spinner size="md" variant="primary" />
<SpinnerOverlay isLoading={true}>{children}</SpinnerOverlay>
<FullPageSpinner loading={true} />
```

---

### Toast

Toast notification component.

**Props:**
```javascript
{
  id: string | number,
  message: string,
  type: 'success' | 'error' | 'warning' | 'info',
  duration: number,               // Auto-dismiss in ms (0 = never)
  onClose: function,
}
```

**Example:**
```jsx
// In Redux:
dispatch(addToast({
  message: 'City added to favorites!',
  type: 'success',
  duration: 3000
}));

// Component:
<Toast
  id={1}
  message="Success!"
  type="success"
  duration={3000}
  onClose={() => removeToast(1)}
/>

<ToastContainer toasts={toasts} onClose={removeToast} />
```

---

### Navbar

Main navigation bar with search and theme toggle.

**Props:**
```javascript
{
  onSearchClick: function,        // Search button callback
}
```

**Example:**
```jsx
<Navbar onSearchClick={() => setShowSearch(true)} />
```

---

## Layout Components

### MainLayout

Main wrapper component with Navbar, content area, and Footer.

**Props:**
```javascript
{
  children: ReactNode,
  onSearchClick: function,
}
```

**Example:**
```jsx
<MainLayout onSearchClick={handleSearch}>
  {children}
</MainLayout>
```

---

### Container

Responsive container with max-width and padding.

**Props:**
```javascript
{
  children: ReactNode,
  size: 'sm' | 'md' | 'lg' | 'xl' | 'full',
  className: string,
}
```

**Example:**
```jsx
<Container size="lg" className="py-8">
  {children}
</Container>
```

---

### Section

Section wrapper with title, subtitle, and container.

**Props:**
```javascript
{
  children: ReactNode,
  title: string,
  subtitle: string,
  containerSize: 'sm' | 'md' | 'lg' | 'xl' | 'full',
  spacing: 'sm' | 'md' | 'lg' | 'xl',
  className: string,
}
```

**Example:**
```jsx
<Section title="7-Day Forecast" subtitle="Next week's weather">
  {forecastCards}
</Section>
```

---

## Component Best Practices

1. **Accessibility**
   - Use semantic HTML
   - Add ARIA labels and roles
   - Support keyboard navigation
   - Test with screen readers

2. **Performance**
   - Use `React.memo` for expensive renders
   - Memoize callbacks with `useCallback`
   - Use `forwardRef` for refs
   - Avoid inline styles

3. **Styling**
   - Use Tailwind CSS utilities
   - Follow color palette
   - Support responsive design
   - Keep classes organized

4. **Documentation**
   - Add JSDoc comments
   - Document all props
   - Show usage examples
   - List variants and sizes

5. **Testing**
   - Test with different props
   - Test error states
   - Test loading states
   - Test responsive behavior

---

## Importing Components

**Named imports:**
```javascript
import { Button, Card, Badge } from '@/components/Common';
import { CurrentWeather, WeatherIcon } from '@/components/Weather';
import { Spinner, Toast, Navbar } from '@/components/UI';
import { MainLayout, Container, Section } from '@/layouts';
```

**Path aliases are configured in `vite.config.js`:**
- `@` → `src`
- `@components` → `src/components`
- `@layouts` → `src/layouts`

---

## Creating New Components

Follow this template:

```jsx
/**
 * Component Name
 * Brief description of what component does
 */

const ComponentName = ({
  prop1,
  prop2 = 'default',
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`base-styles ${className}`} {...props}>
      {children}
    </div>
  );
};

export default ComponentName;
```

## Contribution Guidelines

- Keep components focused and reusable
- Support responsive design
- Include proper accessibility
- Document with examples
- Follow naming conventions
- Test before committing

---

## Component Status

| Component | Status | Notes |
|-----------|--------|-------|
| Button | ✅ Complete | All variants working |
| Card | ✅ Complete | Glassmorphism supported |
| Badge | ✅ Complete | 9 variants available |
| Input | ✅ Complete | Accessible with validation |
| Modal | ✅ Complete | Backdrop dismiss supported |
| WeatherIcon | ✅ Complete | Fallback emojis included |
| CurrentWeather | ✅ Complete | Multi-metric display |
| AirQuality | ✅ Complete | AQI levels & pollutants |
| Skeleton | ✅ Complete | Multiple variants |
| Spinner | ✅ Complete | Multiple sizes/colors |
| Toast | ✅ Complete | Auto-dismiss support |
| Navbar | ✅ Complete | Mobile responsive |
| MainLayout | ✅ Complete | Full page wrapper |
| Container | ✅ Complete | Responsive sizing |
| Section | ✅ Complete | Title & spacing |
| HourlyForecast | 🔄 To do | Next step |
| WeeklyForecast | 🔄 To do | Next step |

---

## Next Components to Create

1. **HourlyForecast** - Display hourly forecast cards
2. **WeeklyForecast** - Display 7-day forecast cards
3. **FavoritesCard** - Favorite city card
4. **SearchResults** - Search suggestions dropdown
5. **WeatherCharts** - Recharts integration
6. **Map** - React Leaflet map display
